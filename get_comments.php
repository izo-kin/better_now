<?php
require_once "config.php";

$video_id = $_GET['video_id'] ?? 0;

$stmt = $conn->prepare("SELECT commenter_name, comment, created_at 
                        FROM video_comments 
                        WHERE video_id=? 
                        ORDER BY created_at DESC");
$stmt->bind_param("i", $video_id);
$stmt->execute();
$res = $stmt->get_result();

$comments = [];
while ($row = $res->fetch_assoc()) {
    $comments[] = $row;
}

echo json_encode($comments);
