const db = require('../config/db'); // Tu conexión a MySQL con promesas

exports.getMapAssets = async (req, res) => {
    try {
        // CORRECCIÓN: Nombres de columnas exactos según tu tabla (latitude/longitude)
        const query = `
            SELECT 
                id, 
                name, 
                latitude, 
                longitude, 
                type, 
                status, 
                company_id 
            FROM assets
        `;
        
        const [rows] = await db.query(query);
        
        // Si no hay datos, devolvemos un array vacío pero con status 200
        if (!rows || rows.length === 0) {
            return res.status(200).json([]);
        }

        // Enviamos los pozos al frontend
        res.status(200).json(rows);
        
    } catch (error) {
        console.error("❌ Error al obtener activos del mapa:", error);
        res.status(500).json({ 
            message: "Error interno al cargar los activos del mapa",
            error: error.message 
        });
    }
};

exports.getAssetDetails = async (req, res) => {
    const { id } = req.params;
    
    try {
        // Usamos una consulta preparada para evitar inyecciones SQL
        const [rows] = await db.query('SELECT * FROM assets WHERE id = ?', [id]);
        
        if (rows.length === 0) {
            return res.status(404).json({ message: "Pozo no encontrado" });
        }

        res.status(200).json(rows[0]);
    } catch (error) {
        console.error(`❌ Error al obtener detalle del pozo ${id}:`, error);
        res.status(500).json({ message: "Error al obtener el detalle técnico" });
    }
};