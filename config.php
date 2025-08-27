<?php
// config.php

// --- Database Configuration ---
$servername = "localhost";
$db_username = "root";      // Your DB username
$db_password = "";          // Your DB password
$dbname = "church_db";      // Your database name

// --- Create Connection ---
$conn = new mysqli($servername, $db_username, $db_password, $dbname);

// --- Check Connection ---
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// --- Optional: Set UTF-8 Encoding ---
$conn->set_charset("utf8mb4");

// --- Session Start ---
if(session_status() == PHP_SESSION_NONE){
    session_start();
}

// --- Optional: Define Constants ---
define('BASE_URL', 'http://localhost/your_project/'); // Change to your project URL

?>
