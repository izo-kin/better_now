<?php
require 'db.php';
echo json_encode([
  'classes' => $pdo->query("SELECT id, name, level, is_registration_required FROM classes ORDER BY level, name")->fetchAll()
]);
