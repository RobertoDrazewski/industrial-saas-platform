const db = require('../config/db'); 
const { QueryTypes } = require('sequelize');

const enviarFormulario = async (req, res) => {
    try {
        const { nombre, email, mensaje } = req.body;
        
        // Extraemos el ID del usuario del token (puesto por el middleware protect)
        const user_id = req.user && req.user.id ? req.user.id : null;

        if (!user_id) {
            return res.status(400).json({ ok: false, msg: "Sesión inválida." });
        }

        // --- CORRECCIÓN DE SINTAXIS PARA SEQUELIZE ---
        // Usamos parámetros nombrados (:variable) para evitar el error de MariaDB
        const sql = `
            INSERT INTO Contacts (user_id, nombre, email, mensaje, fecha) 
            VALUES (:user_id, :nombre, :email, :mensaje, NOW())
        `;
        
        await db.query(sql, {
            replacements: { 
                user_id, 
                nombre, 
                email, 
                mensaje 
            },
            type: QueryTypes.INSERT
        });

        console.log(`✅ [SQL] Mensaje guardado de: ${nombre} (User ID: ${user_id})`);
        
        return res.status(201).json({ 
            ok: true, 
            msg: "Reporte técnico enviado con éxito." 
        });

    } catch (error) {
        console.error("❌ ERROR SQL DETALLADO:", error.message);
        return res.status(500).json({ 
            ok: false, 
            msg: "Error interno al guardar en la base de datos." 
        });
    }
};

const obtenerMensajes = async (req, res) => {
    try {
        // También ajustamos el SELECT para que sea consistente con QueryTypes
        const rows = await db.query('SELECT * FROM Contacts ORDER BY fecha DESC', {
            type: QueryTypes.SELECT
        });

        return res.status(200).json({
            ok: true,
            messages: rows || []
        });
    } catch (error) {
        console.error("❌ Error en obtenerMensajes:", error.message);
        return res.status(500).json({ ok: false, msg: "Error al leer mensajes" });
    }
};

module.exports = {
    obtenerMensajes,
    enviarFormulario
};