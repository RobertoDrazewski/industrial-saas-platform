const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');
const { protect } = require('../middleware/authMiddleware');

// POST: Enviar mensaje desde el formulario
router.post('/', protect, contactController.enviarFormulario);

// GET: Obtener todos los mensajes para el Dashboard
// Usamos 'protect' para que solo usuarios logueados vean la bandeja
router.get('/all', protect, contactController.obtenerMensajes);

module.exports = router;