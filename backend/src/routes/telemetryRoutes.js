const express = require('express');
const router = express.Router();
const telemetryController = require('../controllers/telemetryController');
// Importamos el guardián de seguridad
const { protect } = require('../middleware/authMiddleware');

/**
 * 🚀 1. INGESTA DE DATOS (Simulador Python)
 * Esta ruta permanece PÚBLICA para que los sensores externos
 * puedan enviar datos sin necesidad de manejar sesiones JWT.
 */
router.post('/ingest', telemetryController.ingest); 

/**
 * 📍 2. DATOS DEL MAPA (Protegido)
 * Solo usuarios logueados pueden ver la ubicación de los activos.
 * El middleware 'protect' verificará el Token que envía React.
 */
router.get('/assets/all', protect, telemetryController.getAllAssets);

/**
 * 📈 3. HISTORIAL Y GRÁFICOS (Protegido)
 * Datos detallados de temperatura y presión por pozo.
 */
router.get('/:deviceId', protect, telemetryController.getHistory);

module.exports = router;