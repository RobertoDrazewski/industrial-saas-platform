const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
    let token;

    // 1. Revisar si el token viene en los headers
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];

            // 2. Verificar el token
            const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret_key_ypf');

            // 3. Añadir los datos a req.user
            req.user = decoded;
            return next(); // Usar return aquí asegura que no siga al IF de abajo
        } catch (error) {
            console.error("❌ Token inválido:", error.message);
            return res.status(401).json({ 
                success: false, 
                message: "Sesión expirada o token inválido" 
            });
        }
    }

    // Si llegamos aquí es porque no entró al IF anterior o no había token
    if (!token) {
        return res.status(401).json({ 
            success: false, 
            message: "No autorizado, no hay token" 
        });
    }
};

const adminOnly = (req, res, next) => {
    // Verificamos rol o ID (para el usuario inicial)
    // IMPORTANTE: Asegúrate de que el JWT que generas en el Login incluya 'role' e 'id'
    if (req.user && (req.user.role === 'admin' || req.user.id === 1)) {
        next();
    } else {
        res.status(403).json({ 
            success: false, 
            message: "Acceso denegado: Se requieren permisos de administrador industrial" 
        });
    }
};

// COMPROBACIÓN FINAL: Los nombres aquí deben ser los mismos que en el require del Router
module.exports = { protect, adminOnly };