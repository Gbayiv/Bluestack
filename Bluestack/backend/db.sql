CREATE DATABASE IF NOT EXISTS sistema_medico;
USE sistema_medico;

CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50),
    password VARCHAR(50)
);

CREATE TABLE inventario (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100),
    lote VARCHAR(50),
    clasificacion VARCHAR(50)
);

INSERT INTO usuarios (username, password) VALUES ("admin", "1234");