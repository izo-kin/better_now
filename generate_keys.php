<?php
require_once 'config.php'; // load DB connection + constants

$classes = [
  "Encounter",
  "Transformation",
  "Membership",
  "Servants Heart",
  "Christology",
  "Shephered",
  "Discipleship Evangelism"
];

// Generate 10 keys per class
foreach ($classes as $class) {
  for ($i = 0; $i < 10; $i++) {
    $key = strtoupper(substr(md5(uniqid($class, true)), 0, 8)); // 8-char random key
    $stmt = $conn->prepare("INSERT INTO enrollment_keys (className, enrolKey) VALUES (?, ?)");
    $stmt->bind_param("ss", $class, $key);
    $stmt->execute();
  }
}

echo "✅ Enrollment keys generated successfully!";
