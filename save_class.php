<?php
require_once 'config.php'; // use shared DB connection

// Collect form data safely
$className   = $_POST['className'] ?? '';
$fullName    = $_POST['fullName'] ?? '';
$lineage     = $_POST['lineage'] ?? '';
$reason      = $_POST['reason'] ?? '';
$phone       = $_POST['phone'] ?? '';
$whatsapp    = $_POST['whatsapp'] ?? '';
$mode        = $_POST['mode'] ?? '';
$stoppedClass= $_POST['stoppedClass'] ?? '';
$timePassed  = $_POST['timePassed'] ?? '';

// Insert into database
$sql = "INSERT INTO class_registrations 
        (className, fullName, lineage, reason, phone, whatsapp, mode, stoppedClass, timePassed)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";

$stmt = $conn->prepare($sql);
$stmt->bind_param("sssssssss", $className, $fullName, $lineage, $reason, $phone, $whatsapp, $mode, $stoppedClass, $timePassed);

if ($stmt->execute()) {
  echo "✅ Successfully registered!";
} else {
  echo "❌ Error: " . $stmt->error;
}

$stmt->close();
$conn->close();
?>
