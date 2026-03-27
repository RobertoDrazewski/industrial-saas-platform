const express = require('express');
const router = express.Router();
const path = require('path');

// Rutas dinámicas
const mapController = require('../controllers/mapController');
const { protect } = require('../middlewares/authMiddleware');

// GET http://localhost:4001/api/map/assets
// Ahora incluimos 'protect' para que solo usuarios logueados vean los pozos
router.get('/assets', protect, mapController.getMapAssets);

// Opcional: Ruta para detalles de un pozo específico en el mapa
router.get('/assets/:id', protect, mapController.getAssetDetails);

module.exports = router;