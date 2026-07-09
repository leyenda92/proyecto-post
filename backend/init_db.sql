-- Script para crear la base y la tabla a mano si no se quiere usar create_all()
-- Ejecutar conectado a la instancia de PostgreSQL

CREATE TABLE IF NOT EXISTS posts (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(120) NOT NULL,
    descripcion TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

-- =========================================================================
-- NOTAS Y COMANDOS DE AYUDA 
-- =========================================================================

-- 1. Comando para crear la base de datos a mano (si se usa Postgres Nativo):
-- CREATE DATABASE posts_db;

-- 2. Comando para crear el contenedor de Postgres en Docker (Puerto 5433):
-- docker run --name posts-postgres -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=posts_db -p 5433:5432 -d postgres:latest
