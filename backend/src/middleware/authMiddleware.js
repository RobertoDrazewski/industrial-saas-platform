const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
    let token;

    // 1. Revisar si el token viene en los headers (Authorization: Bearer TOKEN)
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];

            // 2. Verificar el token con la clave secreta
            const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret_key_ypf');

            // 3. Añadir los datos del usuario a la petición (req.user)
            req.user = decoded;

            next(); // Continuar a la ruta
        } catch (error) {
            console.error("❌ Token inválido:", error.message);
            return res.status(401).json({ success: false, message: "No autorizado, token fallido" });
        }
    }

    if (!token) {
        return res.status(401).json({ success: false, message: "No autorizado, no hay token" });
    }
};

// Middleware opcional para rutas que solo puede ver el ADMIN
const adminOnly = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        next();
    } else {
        res.status(403).json({ success: false, message: "Acceso denegado: Se requieren permisos de Admin" });
    }
};

module.exports = { protect, adminOnly };