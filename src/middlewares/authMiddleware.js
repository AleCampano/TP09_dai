const jwt = require('jsonwebtoken');

const verificarToken = (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];

    if (!authHeader) {
      return res.status(401).json({ error: 'No se proporcionó un token.' });
    }

    // El header viene como: "Bearer eyJhbGciOiJIUzI1NiIs..."
    const token = authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({ error: 'Formato de token inválido.' });
    }

    const datosDecodificados = jwt.verify(token, process.env.JWT_SECRET);

    // Guardamos los datos del usuario en req para que los use el controller
    req.user = datosDecodificados;

    next();

  } catch (error) {
    return res.status(401).json({ error: 'Token inválido o expirado.' });
  }
};

module.exports = verificarToken;