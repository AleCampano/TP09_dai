// Utiliza variables de entorno (.env) para resguardar las credenciales críticas del servidor local de PostgreSQL de forma segura.

const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

pool.on('connect', () => {
  console.log('Conectado a la base de datos PostgreSQL.');
});

pool.on('error', (err) => {
  console.error('Error inesperado en el pool de PostgreSQL:', err);
});

module.exports = pool;