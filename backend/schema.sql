CREATE DATABASE IF NOT EXISTS gestor_tareas CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE gestor_tareas;

CREATE TABLE IF NOT EXISTS tareas (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(80) NOT NULL,
    creada_en TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Ejecuta este bloque una sola vez como administrador, cambiando la clave:
-- CREATE USER 'gestor_app'@'127.0.0.1' IDENTIFIED BY 'CAMBIA_ESTA_CLAVE';
-- GRANT SELECT, INSERT ON gestor_tareas.* TO 'gestor_app'@'127.0.0.1';
