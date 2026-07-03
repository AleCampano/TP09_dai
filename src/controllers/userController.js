const userService = require('../services/userService');

// GET /api/usuarios/perfil
const obtenerPerfil = async (req, res) => {
  try {
    const usuario_id = req.user.id;

    const perfil = await userService.obtenerPerfilConPublicaciones(usuario_id);

    res.status(200).json(perfil);

  } catch (error) {
    console.error('Error en obtenerPerfil:', error);
    res.status(500).json({ error: 'Error interno del servidor.' });
  }
};

// PUT /api/usuarios/perfil
const actualizarPerfil = async (req, res) => {
  try {
    const usuario_id = req.user.id;
    const { nombre_completo, biografia, foto_perfil } = req.body;

    const perfilActualizado = await userService.actualizarPerfil(usuario_id, {
      nombre_completo,
      biografia,
      foto_perfil
    });

    res.status(200).json({
      mensaje: 'Perfil actualizado correctamente.',
      usuario: perfilActualizado
    });

  } catch (error) {
    console.error('Error en actualizarPerfil:', error);
    res.status(500).json({ error: 'Error interno del servidor.' });
  }
};

module.exports = { obtenerPerfil, actualizarPerfil };