const db = require('../config/db'); 
const { QueryTypes } = require('sequelize');

/**
 * 1. INGEST: Guarda los datos que envía el simulador.
 */
const ingest = async (req, res) => {
    try {
        const { deviceId, temperature, pressure, type, value, unit } = req.body;

        // Insertamos usando los campos de tu tabla SQL
        const query = `
            INSERT INTO telemetries 
            (device_id, temperature, pressure, company_id, type, value, unit, createdAt, updatedAt) 
            VALUES (?, ?, ?, 1, ?, ?, ?, NOW(), NOW())
        `;

        await db.query(query, {
            // Si el simulador no envía type/value/unit, usamos valores por defecto
            replacements: [
                deviceId, 
                temperature || null, 
                pressure || null, 
                type || 'REAL_TIME', 
                value || pressure || 0, 
                unit || 'PSI'
            ],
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
 * 2. GET LATEST (CRUCIAL): Esta es la función que alimenta al PANEL DE ALERTAS.
 * Busca los últimos 50 registros de la tabla telemetries.
 */
const getLatest = async (req, res) => {
    try {
        // Consultamos los últimos registros para las alertas
        const query = `
            SELECT 
                id, 
                device_id, 
                type, 
                value, 
                unit, 
                createdAt 
            FROM telemetries 
            ORDER BY id DESC 
            LIMIT 50
        `;

        const rows = await db.query(query, { type: QueryTypes.SELECT });
        
        // Enviamos los datos directos para que React los reciba como Array
        res.status(200).json(rows);
    } catch (error) {
        console.error("❌ Error al obtener alertas:", error.message);
        res.status(500).json([]); 
    }
};

/**
 * 3. GET ALL ASSETS: Para el MAPA.
 */
const getAllAssets = async (req, res) => {
    try {
        const query = `SELECT id, name, latitude, longitude, type, status FROM devices`;
        const rows = await db.query(query, { type: QueryTypes.SELECT });
        res.status(200).json(rows);
    } catch (error) {
        res.status(500).json([]);
    }
};

/**
 * 4. GET HISTORY: Para GRÁFICOS.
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
        res.status(200).json(rows.reverse());
    } catch (error) {
        res.status(500).json({ ok: false, error: error.message });
    }
};

// EXPORTAR TODAS LAS FUNCIONES (Asegúrate de incluir getLatest)
module.exports = {
    ingest,
    getLatest,
    getAllAssets,
    getHistory
};