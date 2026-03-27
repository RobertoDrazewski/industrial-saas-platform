const db = require('../config/db');
const { QueryTypes } = require('sequelize');

exports.enviarFormulario = async (req, res) => {
    try {
        const { mensaje } = req.body;

        // 🛡️ Protección: Si no hay usuario en el req, el middleware 'protect' falló
        if (!req.user || !req.user.id) {
            return res.status(401).json({ 
                success: false, 
                message: "Sesión inválida o expirada. Por favor, reingresa." 
            });
        }

        const userId = req.user.id;
        const nombre = req.user.name || req.user.nombre || "Operario";
        const email = req.user.email || "soporte@ypf.com";

        if (!mensaje || mensaje.trim() === "") {
            return res.status(400).json({ success: false, message: "El reporte no puede estar vacío." });
        }

        // Registro en consola para monitoreo del servidor
        console.log(`📩 Guardando reporte de ${email} (ID: ${userId})`);

        await db.query(
            'INSERT INTO contacts (user_id, nombre, email, mensaje, fecha) VALUES (:u, :n, :e, :m, NOW())',
            {
                replacements: { 
                    u: userId, 
                    n: nombre, 
                    e: email, 
                    m: mensaje.trim() 
                },
                type: QueryTypes.INSERT
            }
        );

        return res.status(201).json({ 
            success: true, 
            message: "¡Reporte enviado correctamente al centro de control!" 
        });

    } catch (error) {
        console.error("❌ ERROR CRÍTICO SQL:", error.message);
        return res.status(500).json({ 
            success: false, 
            message: "Error en el servidor al procesar el reporte." 
        });
    }
};

exports.obtenerMensajes = async (req, res) => {
    try {
        // En SELECT, usar QueryTypes.SELECT limpia la respuesta de metadatos de Sequelize
        const mensajes = await db.query('SELECT * FROM contacts ORDER BY fecha DESC', {
            type: QueryTypes.SELECT
        });
        
        res.json({ 
            success: true, 
            count: mensajes.length,
            mensajes 
        });
    } catch (error) {
        console.error("❌ ERROR AL LISTAR:", error.message);
        res.status(500).json({ success: false, message: "No se pudieron recuperar los mensajes." });
    }
};