<?php
header("Content-Type: application/json");
$pdo = new PDO("mysql:host=localhost;dbname=sistema_medico", "root", "");

$metodo = $_SERVER['REQUEST_METHOD'];
$accion = $_GET['accion'] ?? '';

// LOGIN
if ($metodo == 'POST' && $accion == 'login') {
    $data = json_decode(file_get_contents("php://input"), true);
    $stmt = $pdo->prepare("SELECT * FROM usuarios WHERE username = ? AND password = ?");
    $stmt->execute([$data['user'], $data['pass']]);
    if ($stmt->fetch()) echo json_encode(["status" => 200]);
    else http_response_code(401);
}

// LEER
if ($metodo == 'GET' && $accion == 'leer') {
    $stmt = $pdo->query("SELECT * FROM inventario ORDER BY id DESC");
    echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
}

// CREAR
if ($metodo == 'POST' && $accion == 'crear') {
    $data = json_decode(file_get_contents("php://input"), true);
    $stmt = $pdo->prepare("INSERT INTO inventario (nombre, lote, clasificacion) VALUES (?, ?, ?)");
    $stmt->execute([$data['nombre'], $data['lote'], $data['clasificacion']]);
    echo json_encode(["status" => 201]);
}

// ELIMINAR
if ($metodo == 'DELETE' && $accion == 'eliminar') {
    $id = $_GET['id'];
    $stmt = $pdo->prepare("DELETE FROM inventario WHERE id = ?");
    $stmt->execute([$id]);
    echo json_encode(["status" => 200]);
}
?>