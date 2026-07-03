// src/controllers/postController.js

const postService = require('../services/postService');

// GET /api/publicaciones
const obtenerPublicaciones = async (req, res) => {
  try {
    const publicaciones = await postService.obtenerTodasLasPublicaciones();

    res.status(200).json(publicaciones);

  } catch (error) {
    console.error('Error en obtenerPublicaciones:', error);
    res.status(500).json({ error: 'Error interno del servidor.' });
  }
};

// POST /api/publicaciones
const crearPublicacion = async (req, res) => {
  try {
    const { url_imagen, descripcion } = req.body;

    // El id del usuario NO viene del body, viene del token decodificado
    const usuario_id = req.user.id;

    const nuevaPublicacion = await postService.crearPublicacion({
      usuario_id,
      url_imagen,
      descripcion
    });

    res.status(201).json({
      mensaje: 'Publicación creada correctamente.',
      publicacion: nuevaPublicacion
    });

  } catch (error) {
    console.error('Error en crearPublicacion:', error);
    res.status(500).json({ error: 'Error interno del servidor.' });
  }
};

module.exports = { obtenerPublicaciones, crearPublicacion };