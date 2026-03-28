const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// --- MIDDLEWARES BASE ---
app.use(cors());
app.use(express.json());

// Middleware de monitoreo (Para saber qué llega desde React)
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

// --- IMPORTACIONES ---
const authRoutes = require('./routes/authRoutes');
const telemetryRoutes = require('./routes/telemetryRoutes');
const contactRoutes = require('./routes/contactRoutes');

// --- DIAGNÓSTICO DE SEGURIDAD ---
console.log('--- Diagnóstico de Carga ---');
console.log('Auth Routes:', typeof authRoutes === 'function' ? '✅ OK' : '❌ ERROR');
console.log('Telemetry Routes:', typeof telemetryRoutes === 'function' ? '✅ OK' : '❌ ERROR');
console.log('Contact Routes:', typeof contactRoutes === 'function' ? '✅ OK' : '❌ ERROR');

// --- REGISTRO DE RUTAS ---
app.use('/api/auth', authRoutes);
app.use('/api/telemetry', telemetryRoutes);
app.use('/api/contact', contactRoutes);

// --- RUTA DE SALUD Y PRUEBA ---
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'online', 
        port: PORT,
        timestamp: new Date()
    });
});

// --- MANEJO DE RUTAS NO ENCONTRADAS ---
app.use((req, res) => {
    res.status(404).json({ ok: false, msg: 'Ruta no encontrada en el servidor YPF' });
});

const PORT = process.env.PORT || 4001;

app.listen(PORT, () => {
    console.log('-------------------------------------------');
    console.log(`🚀 SERVIDOR YPF ACTIVO EN PUERTO: ${PORT}`);
    console.log(`📡 URL BASE: http://localhost:${PORT}/api`);
    console.log('-------------------------------------------');
});