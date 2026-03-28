const db = require('../config/db'); 
const jwt = require('jsonwebtoken');
const { QueryTypes } = require('sequelize');

exports.register = async (req, res) => {
    const { username, email, password, role } = req.body;

    if (!username || !email || !password) {
        return res.status(400).json({ 
            success: false, 
            message: "Nombre, email y contraseña son obligatorios." 
        });
    }

    try {
        const emailNormalizado = email.trim().toLowerCase();
        const nombreLimpio = username.trim();

        const existingUser = await db.query(
            'SELECT id FROM users WHERE email = :email LIMIT 1',
            {
                replacements: { email: emailNormalizado },
                type: QueryTypes.SELECT
            }
        );

        if (existingUser.length > 0) {
            return res.status(400).json({ 
                success: false, 
                message: "Este email ya pertenece a un operador registrado." 
            });
        }

        // INSERT con retorno de ID (Opcional según dialecto, pero seguro)
        await db.query(
            `INSERT INTO users (name, email, password, role, company_id, createdAt, updatedAt) 
             VALUES (:name, :email, :password, :role, :company_id, NOW(), NOW())`,
            {
                replacements: { 
                    name: nombreLimpio,
                    email: emailNormalizado,
                    password: password, 
                    role: role || 'user',
                    company_id: 1 
                },
                type: QueryTypes.INSERT
            }
        );

        return res.status(201).json({ 
            success: true, 
            message: "Operador dado de alta exitosamente." 
        });

    } catch (error) {
        console.error("❌ ERROR REGISTRO:", error.message);
        return res.status(500).json({ 
            success: false, 
            message: "Error interno: " + (error.sqlMessage || "No se pudo completar el registro.")
        });
    }
};

exports.login = async (req, res) => {
    const email = req.body.email ? req.body.email.trim().toLowerCase() : '';
    const password = req.body.password ? req.body.password.trim() : '';

    if (!email || !password) {
        return res.status(400).json({ success: false, message: "Credenciales incompletas." });
    }

    try {
        const users = await db.query(
            'SELECT * FROM users WHERE email = :email LIMIT 1',
            {
                replacements: { email },
                type: QueryTypes.SELECT
            }
        );

        if (!users || users.length === 0) {
            return res.status(401).json({ success: false, message: "El usuario no existe." });
        }

        const user = users[0];

        if (password !== user.password) {
            return res.status(401).json({ success: false, message: "Contraseña incorrecta." });
        }

        // --- MEJORA DE SEGURIDAD EN EL TOKEN ---
        // Nos aseguramos de que el ID sea un número y que el ROLE exista
        const payload = { 
            id: Number(user.id), // Forzamos a número para que el INSERT de Contactos no falle
            email: user.email, 
            role: user.role || 'user' 
        };

        const token = jwt.sign(
            payload,
            process.env.JWT_SECRET || 'secret_key_ypf',
            { expiresIn: '8h' }
        );

        console.log(`🚀 Sesión iniciada: ${user.name} (ID: ${user.id})`);

        return res.json({
            success: true,
            token,
            user: {
                id: Number(user.id),
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error("❌ ERROR LOGIN:", error.message);
        return res.status(500).json({ success: false, message: "Error de conexión." });
    }
};