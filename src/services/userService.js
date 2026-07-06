const pool = require('../config/db');

// Trae el perfil del usuario + sus publicaciones (JOIN)
const obtenerPerfilConPublicaciones = async (usuario_id) => {
  const usuario = await pool.query(
    `SELECT id, nombre_usuario, nombre_completo, email, foto_perfil, biografia
     FROM usuarios WHERE id = $1`,
    [usuario_id]
  );

  const publicaciones = await pool.query(
    `SELECT id, url_imagen, descripcion, likes, fecha_creacion
     FROM publicaciones WHERE usuario_id = $1
     ORDER BY fecha_creacion DESC`,
    [usuario_id]
  );

  return {
    ...usuario.rows[0],
    publicaciones: publicaciones.rows
  };
};

// Actualiza datos editables del perfil
const actualizarPerfil = async (usuario_id, datos) => {
  const { nombre_completo, biografia, foto_perfil } = datos;

  const resultado = await pool.query(
    `UPDATE usuarios
     SET nombre_completo = $1, biografia = $2, foto_perfil = $3
     WHERE id = $4
     RETURNING id, nombre_usuario, nombre_completo, email, foto_perfil, biografia`,
    [nombre_completo, biografia, foto_perfil, usuario_id]
  );

  return resultado.rows[0];
};

module.exports = { obtenerPerfilConPublicaciones, actualizarPerfil };