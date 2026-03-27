const db = require('../config/db'); 
const { QueryTypes } = require('sequelize');

/**
 * 1. INGEST: Guarda los datos que envía el simulador de Python.
 * Se ejecuta cada vez que un pozo reporta temperatura y presión.
 */
const ingest = async (req, res) => {
    try {
        const { deviceId, temperature, pressure } = req.body;

        // Insertamos en la tabla de telemetría (Historial)
        const query = `
            INSERT INTO telemetries 
            (device_id, temperature, pressure, company_id, type, value, unit, createdAt, updatedAt) 
            VALUES (?, ?, ?, 1, 'REAL_TIME', ?, '°C', NOW(), NOW())
        `;

        await db.query(query, {
            replacements: [deviceId, temperature, pressure, temperature],
            type: QueryTypes.INSERT
        });

        console.log(`✅ [SQL] Datos recibidos del Pozo ID: ${deviceId}`);
        res.status(201).json({ ok: true, message: 'Lectura sincronizada' });
    } catch (error) {
        console.error("❌ Error en Ingest:", error.message);
        res.status(500).json({ ok: false, error: error.message });
    }
};

/**
 * 2. GET ALL ASSETS: Esta es la función que alimenta al MAPA.
 * Busca los datos en la tabla 'devices' que confirmamos que tienes.
 */
const getAllAssets = async (req, res) => {
    try {
        // Consultamos directamente tu tabla 'devices'
        const query = `
            SELECT 
                id, 
                name, 
                latitude, 
                longitude, 
                type, 
                status 
            FROM devices
        `;

        const rows = await db.query(query, { type: QueryTypes.SELECT });
        
        // Log para que veas en la terminal de Node si está encontrando los pozos
        console.log(`📡 Mapa: Enviando ${rows.length} dispositivos desde la tabla 'devices'`);
        
        res.status(200).json(rows);
    } catch (error) {
        console.error("❌ Error al obtener dispositivos para el mapa:", error.message);
        res.status(500).json([]); // Enviamos array vacío para que el mapa no explote
    }
};

/**
 * 3. GET HISTORY: Obtiene las últimas 20 lecturas de un pozo para los gráficos.
 */
const getHistory = async (req, res) => {
    try {
        const { deviceId } = req.params;

        const query = `
            SELECT temperature, pressure, createdAt 
            FROM telemetries 
            WHERE device_id = ? 
            ORDER BY createdAt DESC 
            LIMIT 20
        `;

        const rows = await db.query(query, {
            replacements: [deviceId],
            type: QueryTypes.SELECT
        });

        // Invertimos el array para que el gráfico se vea de izquierda a derecha (antiguo a nuevo)
        res.status(200).json(rows.reverse());
    } catch (error) {
        console.error("❌ Error al obtener historial:", error.message);
        res.status(500).json({ ok: false, error: error.message });
    }
};

module.exports = {
    ingest,
    getAllAssets,
    getHistory
};