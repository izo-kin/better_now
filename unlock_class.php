<?php
session_start();
require_once "config.php";

$data = json_decode(file_get_contents("php://input"), true);
$class = $data['class'] ?? '';
$key   = $data['key'] ?? '';

$stmt = $conn->prepare("SELECT enrolKey FROM enrollment_keys WHERE className=? ORDER BY created_at DESC LIMIT 1");
$stmt->bind_param("s", $class);
$stmt->execute();
$res = $stmt->get_result();
$row = $res->fetch_assoc();

if ($row && $row['enrolKey'] === $key) {
    if (!isset($_SESSION['unlocked_classes'])) {
        $_SESSION['unlocked_classes'] = [];
    }
    if (!in_array($class, $_SESSION['unlocked_classes'])) {
        $_SESSION['unlocked_classes'][] = $class;
    }
    echo json_encode(["status"=>"success"]);
} else {
    echo json_encode(["status"=>"error","msg"=>"Invalid key"]);
}
