//Su única función es definir el verbo HTTP, el endpoint y delegar la ejecución a los middlewares y controladores correspondientes.

const express = require('express');
const router = express.Router();

const authController = require('../controllers/authController');
const { validarRegistro } = require('../middlewares/validationMiddleware');

router.post('/register', validarRegistro, authController.register);
router.post('/login', authController.login);

module.exports = router;