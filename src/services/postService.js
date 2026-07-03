const pool = require('../config/db');

// Devuelve todas las publicaciones para el feed, con datos básicos del autor
const obtenerTodasLasPublicaciones = async () => {
  const resultado = await pool.query(
    `SELECT p.id, p.url_imagen, p.descripcion, p.likes, p.fecha_creacion,
            u.id AS usuario_id, u.nombre_usuario, u.foto_perfil
     FROM publicaciones p
     JOIN usuarios u ON p.usuario_id = u.id
     ORDER BY p.fecha_creacion DESC`
  );

  return resultado.rows;
};

// Crea una publicación nueva asociada a un usuario
const crearPublicacion = async (datosPublicacion) => {
  const { usuario_id, url_imagen, descripcion } = datosPublicacion;

  const resultado = await pool.query(
    `INSERT INTO publicaciones (usuario_id, url_imagen, descripcion)
     VALUES ($1, $2, $3)
     RETURNING id, usuario_id, url_imagen, descripcion, likes, fecha_creacion`,
    [usuario_id, url_imagen, descripcion]
  );

  return resultado.rows[0];
};

module.exports = { obtenerTodasLasPublicaciones, crearPublicacion };