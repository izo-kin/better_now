<?php
// save_progress.php
require 'db.php';
require 'helpers.php';

$user_id = require_user();

$input = json_decode(file_get_contents('php://input'), true);
if (!$input) $input = $_POST;

$class_id = (int)($input['class_id'] ?? 0);
$topic_id = (int)($input['topic_id'] ?? 0);
$type     = strtolower(trim($input['resource_type'] ?? ''));

if (!$class_id || !$topic_id || !in_array($type, ['pdf','audio'])) {
  json_error('Missing or invalid parameters');
}

try {
  // Ensure topic belongs to class
  $stmt = $pdo->prepare("SELECT id FROM topics WHERE id=? AND class_id=?");
  $stmt->execute([$topic_id, $class_id]);
  if (!$stmt->fetch()) json_error('Topic not found in class', 404);

  // Upsert progress
  $col = $type === 'pdf' ? 'pdf_completed' : 'audio_completed';
  $pdo->prepare("
    INSERT INTO user_topic_progress (user_id, class_id, topic_id, {$col}, completed_at)
    VALUES (?, ?, ?, 1, NOW())
    ON DUPLICATE KEY UPDATE {$col}=VALUES({$col}),
      completed_at = IF(pdf_completed=1 OR audio_completed=1, completed_at, NOW())
  ")->execute([$user_id, $class_id, $topic_id]);

  // Compute overall progress %
  // Total topics in class
  $total = (int)$pdo->query("SELECT COUNT(*) FROM topics WHERE class_id={$class_id}")->fetchColumn();

  // Completed topics = any resource done
  $doneStmt = $pdo->prepare("
    SELECT COUNT(*) FROM user_topic_progress
    WHERE user_id=? AND class_id=? AND (pdf_completed=1 OR audio_completed=1)
  ");
  $doneStmt->execute([$user_id, $class_id]);
  $done = (int)$doneStmt->fetchColumn();

  $percent = $total ? round(($done / $total) * 100) : 0;

  json_ok(['ok' => true, 'progress_percent' => $percent, 'completed_topics' => $done, 'total_topics' => $total]);
} catch (Exception $e) {
  json_error('Server error', 500);
}
