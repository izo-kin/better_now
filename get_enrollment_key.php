<?php
require_once "config.php";

$className = $_GET['class'] ?? '';

if ($className) {
    $stmt = $conn->prepare("SELECT enrolKey FROM enrollment_keys 
                            WHERE className=? 
                            ORDER BY created_at DESC LIMIT 1");
    $stmt->bind_param("s", $className);
    $stmt->execute();
    $res = $stmt->get_result();
    $row = $res->fetch_assoc();

    echo json_encode(['key' => $row['enrolKey'] ?? null]);
} else {
    echo json_encode(['key' => null]);
}
