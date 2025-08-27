<?php
require_once 'config.php'; // use shared DB connection

header('Content-Type: application/json');

$key = $_GET['key'] ?? '';
$user = $_GET['user'] ?? '';
$key = $conn->real_escape_string($key);
$user = $conn->real_escape_string($user);

// Get the key info
$sql = "SELECT * FROM enrollment_keys WHERE enrolKey='$key' LIMIT 1";
$result = $conn->query($sql);

if ($result->num_rows > 0) {
    $row = $result->fetch_assoc();
    $className = $row['className'];

    if ($row['used_by'] === null) {
        // Key unused → allow and mark as used by this user if requested
        if (isset($_GET['markUsed']) && $_GET['markUsed'] == 1) {
            $conn->query("UPDATE enrollment_keys SET used_by='$user' WHERE id=".$row['id']);
        }
        $isValid = true;
    } elseif ($row['used_by'] === $user) {
        // Key already used by this same user → allow reuse
        $isValid = true;
    } else {
        // Key used by someone else → reject
        echo json_encode(['valid'=>false, 'className'=>$className]);
        exit;
    }

    if ($isValid) {
        // Ensure progress record exists for this user & class
        $checkProgress = $conn->query("SELECT * FROM progress WHERE user='$user' AND className='$className' LIMIT 1");

        if ($checkProgress->num_rows == 0) {
            // Insert empty progress tracking row
            $conn->query("INSERT INTO progress (user, className, topics_completed, exam_completed) VALUES ('$user','$className','',0)");
        }

        // Fetch latest progress
        $progress = $conn->query("SELECT * FROM progress WHERE user='$user' AND className='$className' LIMIT 1")->fetch_assoc();

        echo json_encode([
            'valid' => true,
            'className' => $className,
            'topics_completed' => $progress['topics_completed'],
            'exam_completed' => (bool)$progress['exam_completed']
        ]);
    }
} else {
    echo json_encode(['valid'=>false,'className'=>'Unknown']);
}

$conn->close();
