const { Sequelize } = require('sequelize');
require('dotenv').config();

// Creamos la instancia de Sequelize
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS || '',
  {
    host: process.env.DB_HOST || '127.0.0.1',
    dialect: 'mysql',
    logging: false, // 👈 Mantén esto en false para no llenar la consola de logs de SQL
    port: process.env.DB_PORT || 3306, // 👈 Añadimos el puerto por si acaso
    dialectOptions: {
      connectTimeout: 5000 // Subimos a 5 seg para evitar cortes en redes lentas
    },
    pool: {
      max: 10, // Aumentamos a 10 para soportar más usuarios concurrentes
      min: 0,
      acquire: 30000,
      idle: 10000
    },
    // Esto asegura que las fechas se manejen correctamente en el huso horario local
    timezone: '-03:00' 
  }
);

// 🧪 FUNCIÓN DE PRUEBA: Para confirmar la conexión al arrancar
const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ [DB] Conexión establecida con éxito con MariaDB/MySQL.');
  } catch (error) {
    console.error('❌ [DB] No se pudo conectar a la base de datos:', error.message);
  }
};

testConnection();

module.exports = sequelize;