<?php
session_start();
require_once "config.php";

$data = json_decode(file_get_contents("php://input"), true);

$video_id = $data['video_id'] ?? 0;
$name     = trim($data['name'] ?? '');
$comment  = trim($data['comment'] ?? '');
$class    = trim($data['class'] ?? '');

// Check if unlocked
if (!isset($_SESSION['unlocked_classes']) || !in_array($class, $_SESSION['unlocked_classes'])) {
    echo json_encode(["status"=>"error","msg"=>"You must unlock this class before commenting"]);
    exit;
}

if ($video_id && $name && $comment) {
    $stmt = $conn->prepare("INSERT INTO video_comments (video_id, commenter_name, comment) VALUES (?,?,?)");
    $stmt->bind_param("iss", $video_id, $name, $comment);
    if ($stmt->execute()) {
        echo json_encode(["status"=>"success"]);
    } else {
        echo json_encode(["status"=>"error","msg"=>$stmt->error]);
    }
} else {
    echo json_encode(["status"=>"error","msg"=>"Missing fields"]);
}
