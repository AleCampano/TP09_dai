const pool = require('../config/db');

// Busca un usuario por email O por nombre_usuario (para el chequeo de duplicados en el registro)
const buscarUsuarioPorEmailOUsername = async (email, nombre_usuario) => {
  const resultado = await pool.query(
    'SELECT * FROM usuarios WHERE email = $1 OR nombre_usuario = $2',
    [email, nombre_usuario]
  );

  return resultado.rows[0]; // undefined si no encontró nada
};

// Busca un usuario solo por email (para el login)
const buscarUsuarioPorEmail = async (email) => {
  const resultado = await pool.query(
    'SELECT * FROM usuarios WHERE email = $1',
    [email]
  );

  return resultado.rows[0];
};

// Crea un usuario nuevo en la base de datos
const crearUsuario = async (datosUsuario) => {
  const { nombre_usuario, nombre_completo, email, password } = datosUsuario;

  const resultado = await pool.query(
    `INSERT INTO usuarios (nombre_usuario, nombre_completo, email, password)
     VALUES ($1, $2, $3, $4)
     RETURNING id, nombre_usuario, nombre_completo, email`,
    [nombre_usuario, nombre_completo, email, password]
  );

  return resultado.rows[0];
};

module.exports = { buscarUsuarioPorEmailOUsername, buscarUsuarioPorEmail, crearUsuario };