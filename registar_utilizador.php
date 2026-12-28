<?php
header('Content-Type: application/json');
require 'conexao.php'; 

$data = json_decode(file_get_contents("php://input"), true);

if ($data) {
    $tipo = $conn->real_escape_string($data['tipo']);
    $nome = $conn->real_escape_string($data['nome']);
    $email = $conn->real_escape_string($data['email']);
    $telefone = $conn->real_escape_string($data['telefone']);
    $nif = $conn->real_escape_string($data['nif']);
    
    
    $senha = password_hash($data['senha'], PASSWORD_DEFAULT); 

    
    
    $check = $conn->query("SELECT id FROM utilizadores WHERE email = '$email'");
    if ($check->num_rows > 0) {
        echo json_encode(["status" => "erro", "mensagem" => "Este email já está registado!"]);
        exit;
    }

    $sql = "INSERT INTO utilizadores (tipo, nome, email, telefone, nif, senha) 
            VALUES ('$tipo', '$nome', '$email', '$telefone', '$nif', '$senha')";

    if ($conn->query($sql) === TRUE) {
        echo json_encode(["status" => "sucesso"]);
    } else {
        echo json_encode(["status" => "erro", "mensagem" => "Erro na base de dados: " . $conn->error]);
    }
}
?>