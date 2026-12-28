<?php
header('Content-Type: application/json');
require 'conexao.php';

$sql = "SELECT * FROM produtos ORDER BY data_registo DESC";
$result = $conn->query($sql);

$produtos = [];
while ($row = $result->fetch_assoc()) {
    $produtos[] = $row;
}

echo json_encode($produtos);
?>