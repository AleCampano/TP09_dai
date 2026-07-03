// src/controllers/authController.js
// // ¿Qué hace un controller y qué NO hace?
// El controller es el "traductor" entre HTTP y tu lógica de negocio. Sus responsabilidades son:

// Sacar datos de req (body, params, query)
// Llamar a las funciones del service correspondiente
// Devolver la respuesta HTTP con el código correcto (200, 201, 400, 401, 500)
// Capturar errores con try/catch

// Lo que nunca debe hacer un controller: escribir SQL. Eso es trabajo exclusivo de services. Si en algún momento ves un pool.query(...) dentro de un controller, es señal de que rompiste la arquitectura por capas.
// Para authController.js vamos a necesitar dos funciones: register y login. Como todavía no hicimos authService.js, voy a escribir el controller asumiendo que el service va a tener estas funciones (esto es normal en diseño por capas, se llama "programar contra una interfaz"):

// authService.buscarUsuarioPorEmailOUsername(email, nombre_usuario)
// authService.crearUsuario(datosUsuario)
// authService.buscarUsuarioPorEmail(email)


const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const authService = require('../services/authService');

// POST /api/auth/register
const register = async (req, res) => {
  try {
    const { nombre_usuario, nombre_completo, email, password } = req.body;

    // 1. Verificar que no exista ya un usuario con ese email o nickname
    const usuarioExistente = await authService.buscarUsuarioPorEmailOUsername(email, nombre_usuario);

    if (usuarioExistente) {
      return res.status(400).json({ error: 'El email o el nombre de usuario ya está en uso.' });
    }

    // 2. Encriptar la contraseña antes de guardarla
    const salt = await bcrypt.genSalt(10);
    const passwordHasheada = await bcrypt.hash(password, salt);

    // 3. Crear el usuario en la base de datos
    const nuevoUsuario = await authService.crearUsuario({
      nombre_usuario,
      nombre_completo,
      email,
      password: passwordHasheada
    });

    // 4. Responder sin exponer el hash de la contraseña
    res.status(201).json({
      mensaje: 'Usuario registrado correctamente.',
      usuario: {
        id: nuevoUsuario.id,
        nombre_usuario: nuevoUsuario.nombre_usuario,
        email: nuevoUsuario.email
      }
    });

  } catch (error) {
    console.error('Error en register:', error);
    res.status(500).json({ error: 'Error interno del servidor.' });
  }
};

// POST /api/auth/login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Buscar al usuario por email
    const usuario = await authService.buscarUsuarioPorEmail(email);

    if (!usuario) {
      return res.status(401).json({ error: 'Credenciales inválidas.' });
    }

    // 2. Comparar la contraseña ingresada contra el hash guardado
    const passwordValida = await bcrypt.compare(password, usuario.password);

    if (!passwordValida) {
      return res.status(401).json({ error: 'Credenciales inválidas.' });
    }

    // 3. Generar el token JWT
    const token = jwt.sign(
      {
        id: usuario.id,
        nombre_usuario: usuario.nombre_usuario
      },
      process.env.JWT_SECRET,
      { expiresIn: '2h' }
    );

    // 4. Responder con el token
    res.status(200).json({
      mensaje: 'Login exitoso.',
      token
    });

  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({ error: 'Error interno del servidor.' });
  }
};

module.exports = { register, login };