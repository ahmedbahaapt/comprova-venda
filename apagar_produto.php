<?php
require 'conexao.php';

if (isset($_GET['id'])) {
    $id = (int)$_GET['id'];
    $sql = "DELETE FROM produtos WHERE id = $id";
    $conn->query($sql);
}
?>