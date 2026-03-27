const db = require('../config/db'); 
const jwt = require('jsonwebtoken');
const { QueryTypes } = require('sequelize');

/**
 * REGISTER: Alta de Operadores
 * Resuelve: Error 500, Data Truncated y Mapeo de Columnas
 */
exports.register = async (req, res) => {
    // 1. Extraemos los datos tal cual vienen del formulario React
    const { username, email, password, role } = req.body;

    // Validación de seguridad básica
    if (!username || !email || !password) {
        return res.status(400).json({ 
            success: false, 
            message: "Nombre, email y contraseña son obligatorios." 
        });
    }

    try {
        const emailNormalizado = email.trim().toLowerCase();
        const nombreLimpio = username.trim();

        // 2. Verificar duplicados antes de insertar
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

        // 3. INSERT CRÍTICO: El orden aquí DEBE coincidir con los VALUES
        // Usamos NOW() para createdAt y updatedAt automáticamente
        await db.query(
            `INSERT INTO users (name, email, password, role, company_id, createdAt, updatedAt) 
             VALUES (:name, :email, :password, :role, :company_id, NOW(), NOW())`,
            {
                replacements: { 
                    name: nombreLimpio,      // Columna 'name'
                    email: emailNormalizado,  // Columna 'email'
                    password: password,       // Columna 'password'
                    role: role || 'user',    // Columna 'role' (Enviamos 'user' que es seguro)
                    company_id: 1             // Columna 'company_id' (Valor por defecto YPF)
                },
                type: QueryTypes.INSERT
            }
        );

        console.log(`✅ Registro exitoso: ${nombreLimpio} [${emailNormalizado}]`);
        
        return res.status(201).json({ 
            success: true, 
            message: "Operador dado de alta exitosamente en la base de datos." 
        });

    } catch (error) {
        // Log para diagnóstico en la terminal de Node
        console.error("❌ ERROR EN BASE DE DATOS:", error.sqlMessage || error.message);

        // Respuesta específica si el error es por el tamaño de la columna 'role' o 'name'
        if (error.code === 'ER_WARN_DATA_TRUNCATED' || error.errno === 1265) {
            return res.status(500).json({ 
                success: false, 
                message: "Error de formato: Un campo es demasiado largo para la base de datos." 
            });
        }

        return res.status(500).json({ 
            success: false, 
            message: "Error interno: " + (error.sqlMessage || "No se pudo completar el registro.")
        });
    }
};

/**
 * LOGIN: Acceso a la Terminal
 */
exports.login = async (req, res) => {
    const email = req.body.email ? req.body.email.trim().toLowerCase() : '';
    const password = req.body.password ? req.body.password.trim() : '';

    if (!email || !password) {
        return res.status(400).json({ success: false, message: "Credenciales incompletas." });
    }

    try {
        // Buscar por email en la columna correcta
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

        // Verificación (Texto plano para desarrollo)
        if (password !== user.password) {
            return res.status(401).json({ success: false, message: "Contraseña incorrecta." });
        }

        // Firmar Token JWT
        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            process.env.JWT_SECRET || 'secret_key_ypf',
            { expiresIn: '8h' }
        );

        console.log(`🚀 Sesión iniciada: ${user.name}`);

        return res.json({
            success: true,
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error("❌ ERROR LOGIN:", error.message);
        return res.status(500).json({ success: false, message: "Error de conexión con el servidor." });
    }
};