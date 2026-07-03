// Valida los datos del body cuando alguien se registra
const validarRegistro = (req, res, next) => {
  const { nombre_usuario, nombre_completo, email, password } = req.body;

  if (!nombre_usuario || !nombre_completo || !email || !password) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios.' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'El email no tiene un formato válido.' });
  }

  if (password.length < 6) {
    return res.status(400).json({ error: 'La contraseña debe tener al menos 6 caracteres.' });
  }

  next();
};

// Valida los datos del body cuando alguien crea una publicación
const validarPublicacion = (req, res, next) => {
  const { url_imagen } = req.body;

  if (!url_imagen) {
    return res.status(400).json({ error: 'La URL de la imagen es obligatoria.' });
  }

  next();
};

module.exports = { validarRegistro, validarPublicacion };