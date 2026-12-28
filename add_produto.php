<?php
header('Content-Type: application/json');
require 'conexao.php';


$data = json_decode(file_get_contents("php://input"), true);

if ($data) {
    $nome = $conn->real_escape_string($data['nome']);
    $plataforma = $conn->real_escape_string($data['plataforma']);
    $preco = (float)$data['preco'];
    $estado = $conn->real_escape_string($data['estado']);
    $desc = $conn->real_escape_string($data['desc']);
    $imagem = $conn->real_escape_string($data['imagem']);

    $sql = "INSERT INTO produtos (nome, plataforma, preco, estado, descricao, imagem) 
            VALUES ('$nome', '$plataforma', $preco, '$estado', '$desc', '$imagem')";

    if ($conn->query($sql) === TRUE) {
        echo json_encode(["status" => "sucesso"]);
    } else {
        echo json_encode(["status" => "erro", "mensagem" => $conn->error]);
    }
}
?>