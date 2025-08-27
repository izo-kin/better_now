<?php
// start_exam.php
require 'db.php';
require 'helpers.php';

$user_id  = require_user();
$class_id = (int)($_GET['class_id'] ?? 0);
if (!$class_id) json_error('class_id required');

try {
  // Check all topics done
  $total = (int)$pdo->query("SELECT COUNT(*) FROM topics WHERE class_id={$class_id}")->fetchColumn();

  $doneStmt = $pdo->prepare("
    SELECT COUNT(*) FROM user_topic_progress
    WHERE user_id=? AND class_id=? AND (pdf_completed=1 OR audio_completed=1)
  ");
  $doneStmt->execute([$user_id, $class_id]);
  $done = (int)$doneStmt->fetchColumn();

  if ($total === 0) json_error('No topics configured for this class', 400);
  if ($done < $total) json_error('Complete all topics before starting the exam', 403);

  // Fetch up to 50 random questions
  $q = $pdo->prepare("SELECT id, question, opt_a, opt_b, opt_c, opt_d FROM exam_questions WHERE class_id=? ORDER BY RAND() LIMIT 50");
  $q->execute([$class_id]);
  $questions = $q->fetchAll();

  if (count($questions) < 50) {
    // If you insist on 50, you can error, or proceed with fewer:
    // json_error('Not enough questions (need 50)', 400);
  }

  // Return without correct answers
  json_ok(['questions' => $questions]);
} catch (Exception $e) {
  json_error('Server error', 500);
}
