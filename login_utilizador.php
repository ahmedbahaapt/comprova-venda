<?php
header('Content-Type: application/json');
require 'conexao.php';

$data = json_decode(file_get_contents("php://input"), true);

if ($data) {
    $email = $conn->real_escape_string($data['email']);
    $senhaTentativa = $data['senha'];

    $sql = "SELECT id, nome, tipo, senha FROM utilizadores WHERE email = '$email'";
    $result = $conn->query($sql);

    if ($result->num_rows > 0) {
        $user = $result->fetch_assoc();
        

        if (password_verify($senhaTentativa, $user['senha'])) {
            unset($user['senha']); 
            echo json_encode(["status" => "sucesso", "utilizador" => $user]);
        } else {
            echo json_encode(["status" => "erro", "mensagem" => "Palavra-passe incorreta."]);
        }
    } else {
        echo json_encode(["status" => "erro", "mensagem" => "Utilizador não encontrado. Cria uma conta."]);
    }
}
?>