<?php
// get_progress.php
require 'db.php';
require 'helpers.php';

$user_id  = require_user();
$class_id = (int)($_GET['class_id'] ?? 0);
if (!$class_id) json_error('class_id required');

try {
  // Total topics
  $total = (int)$pdo->query("SELECT COUNT(*) FROM topics WHERE class_id={$class_id}")->fetchColumn();

  // Completed (either resource)
  $doneStmt = $pdo->prepare("
    SELECT topic_id FROM user_topic_progress
    WHERE user_id=? AND class_id=? AND (pdf_completed=1 OR audio_completed=1)
  ");
  $doneStmt->execute([$user_id, $class_id]);
  $completedTopicIds = array_column($doneStmt->fetchAll(), 'topic_id');

  $percent = $total ? round((count($completedTopicIds) / $total) * 100) : 0;

  // Figure out the next unlockable topic by order
  $topics = $pdo->prepare("SELECT id, title, order_index FROM topics WHERE class_id=? ORDER BY order_index ASC");
  $topics->execute([$class_id]);
  $rows = $topics->fetchAll();

  $unlocked = [];
  $allDone = true;
  foreach ($rows as $row) {
    $isDone = in_array($row['id'], $completedTopicIds, true);
    $allDone = $allDone && $isDone;

    // Sequential unlock: a topic is unlocked if all previous are done
    $unlocked[$row['id']] = $isDone || (count($unlocked) === 0 ? true : !in_array(false, array_values($unlocked), true));
  }

  json_ok([
    'progress_percent' => $percent,
    'completed_topic_ids' => $completedTopicIds,
    'topics' => $rows,
    'unlocked_map' => $unlocked,
    'all_topics_completed' => $allDone
  ]);
} catch (Exception $e) {
  json_error('Server error', 500);
}
