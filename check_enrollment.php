<?php
require 'db.php';
require 'helpers.php';

$user_id = require_user(); // must be signed in
$class_id = (int)($_GET['class_id'] ?? 0);
if (!$class_id) { echo json_encode(['error'=>'class_id required']); exit; }

$stmt = $pdo->prepare("SELECT 1 FROM user_enrollments WHERE user_id=? AND class_id=? AND status='active' LIMIT 1");
$stmt->execute([$user_id, $class_id]);
echo json_encode(['enrolled' => (bool)$stmt->fetchColumn()]);
