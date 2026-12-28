<?php
$host = 'localhost';
$db   = 'comprovavenda';
$user = 'root';
$pass = 'root'; 

$conn = new mysqli($host, $user, $pass, $db);

if ($conn->connect_error) {
    die("Erro de ligação: " . $conn->connect_error);
}
$conn->set_charset("utf8mb4");
?>