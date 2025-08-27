<?php
// submit_exam.php
require 'db.php';
require 'helpers.php';

$user_id = require_user();

$data = json_decode(file_get_contents('php://input'), true);
if (!$data) $data = $_POST;

$class_id = (int)($data['class_id'] ?? 0);
$answers  = $data['answers'] ?? null; // array of {question_id, chosen_opt}

if (!$class_id || !is_array($answers) || empty($answers)) {
  json_error('Invalid payload');
}

try {
  // Build map of correct answers
  $ids = array_map('intval', array_column($answers, 'question_id'));
  $in  = implode(',', array_fill(0, count($ids), '?'));

  $stmt = $pdo->prepare("SELECT id, correct_opt FROM exam_questions WHERE id IN ($in) AND class_id=?");
  $params = $ids;
  $params[] = $class_id;
  $stmt->execute($params);
  $rows = $stmt->fetchAll();

  $correctMap = [];
  foreach ($rows as $r) $correctMap[(int)$r['id']] = $r['correct_opt'];

  $correctCount = 0;
  $marked = [];
  foreach ($answers as $a) {
    $qid = (int)$a['question_id'];
    $chosen = strtoupper(trim($a['chosen_opt'] ?? ''));
    $isCorrect = isset($correctMap[$qid]) && $correctMap[$qid] === $chosen;
    if ($isCorrect) $correctCount++;
    $marked[] = ['question_id' => $qid, 'chosen_opt' => $chosen, 'is_correct' => $isCorrect ? 1 : 0];
  }

  // Score out of 100 based on number of questions answered
  $score = round(($correctCount / count($answers)) * 100);
  $status = $score >= 60 ? 'passed' : 'failed';

  // Save attempt
  $pdo->beginTransaction();

  $insAttempt = $pdo->prepare("INSERT INTO exam_attempts (user_id, class_id, score, status) VALUES (?, ?, ?, ?)");
  $insAttempt->execute([$user_id, $class_id, $score, $status]);
  $attempt_id = (int)$pdo->lastInsertId();

  $insAns = $pdo->prepare("INSERT INTO exam_attempt_answers (attempt_id, question_id, chosen_opt, is_correct) VALUES (?, ?, ?, ?)");
  foreach ($marked as $m) {
    $insAns->execute([$attempt_id, $m['question_id'], $m['chosen_opt'], $m['is_correct']]);
  }

  $pdo->commit();

  // Fetch user phone to message (adapt to your users schema)
  $usr = $pdo->prepare("SELECT phone, full_name FROM users WHERE id=? LIMIT 1");
  $usr->execute([$user_id]);
  $u = $usr->fetch();
  $phone = $u['phone'] ?? null;
  $name  = $u['full_name'] ?? 'Student';

  // Class name
  $c = $pdo->prepare("SELECT name FROM classes WHERE id=?");
  $c->execute([$class_id]);
  $className = $c->fetchColumn() ?: 'Your Class';

  if ($phone) {
    if ($status === 'passed') {
      $msg = "Congratulations {$name}! You scored {$score}% and PASSED {$className}. Your teacher will share the enrollment key for the next class.";
    } else {
      $msg = "Hello {$name}, you scored {$score}% in {$className}. Passing mark is 60%. Please review and try again. Your current enrollment key remains valid.";
    }
    send_whatsapp($phone, $msg);
  }

  json_ok(['score' => $score, 'status' => $status, 'attempt_id' => $attempt_id]);
} catch (Exception $e) {
  if ($pdo->inTransaction()) $pdo->rollBack();
  json_error('Server error', 500);
}
