const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Importaciones
const authRoutes = require('./routes/authRoutes');
const telemetryRoutes = require('./routes/telemetryRoutes');
const contactRoutes = require('./routes/contactRoutes');

// --- DIAGNÓSTICO DE SEGURIDAD ---
console.log('Verificando rutas cargadas:');
console.log('Auth:', typeof authRoutes);
console.log('Telemetry:', typeof telemetryRoutes);
console.log('Contact:', typeof contactRoutes);

// --- REGISTRO DE RUTAS ---
if (typeof authRoutes === 'function') app.use('/api/auth', authRoutes);
if (typeof telemetryRoutes === 'function') app.use('/api/telemetry', telemetryRoutes);
if (typeof contactRoutes === 'function') app.use('/api/contact', contactRoutes);

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 4001;
app.listen(PORT, () => {
    console.log(`🚀 SERVIDOR YPF ACTIVO EN PUERTO: ${PORT}`);
});