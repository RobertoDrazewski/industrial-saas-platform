const express = require('express');
const router = express.Router();
const telemetryController = require('../controllers/telemetryController');
const { protect } = require('../middleware/authMiddleware');

/**
 * 🚀 1. INGESTA DE DATOS (Simulador Python)
 */
router.post('/ingest', telemetryController.ingest); 

/**
 * 🔔 2. ÚLTIMAS ALERTAS / TELEMETRÍA (NUEVA RUTA)
 * Esta es la que usa PanelAlarmas.jsx. 
 * La dejamos con 'protect' para que solo usuarios logueados vean las alertas.
 */
router.get('/latest', protect, telemetryController.getLatest);

/**
 * 📍 3. DATOS DEL MAPA (Protegido)
 */
router.get('/assets/all', protect, telemetryController.getAllAssets);

/**
 * 📈 4. HISTORIAL Y GRÁFICOS (Protegido)
 * Importante: Esta ruta debe ir AL FINAL para no confundirse con '/latest'
 */
router.get('/:deviceId', protect, telemetryController.getHistory);

module.exports = router;