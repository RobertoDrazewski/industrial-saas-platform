const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// --- DIAGNÓSTICO INTERNO (Ver esto en la consola al arrancar) ---
console.log('--- Validando Handlers de Contacto ---');
console.log('1. Middleware Protect:', typeof protect);
console.log('2. Middleware AdminOnly:', typeof adminOnly);
console.log('3. Controller obtenerMensajes:', typeof contactController.obtenerMensajes);

// --- VALIDACIÓN ANTI-CRASH ---
// Si alguna función no existe, el servidor lanzará un error claro antes de romperse
if (typeof protect !== 'function' || typeof adminOnly !== 'function' || typeof contactController.obtenerMensajes !== 'function') {
    console.error('❌ ERROR CRÍTICO: Una de las funciones en contactRoutes no está definida.');
    console.error('Revisa que nombres coincidan en Middleware y Controller.');
}

// --- RUTAS ---

// POST: Enviar mensaje (Solo requiere estar logueado)
router.post('/', protect, contactController.enviarFormulario);

// GET: Bandeja de entrada (Requiere Logueo + Rango Admin)
// Si la línea de abajo fallaba, era porque contactController.obtenerMensajes NO EXISTÍA
router.get('/all', protect, adminOnly, contactController.obtenerMensajes);

module.exports = router;