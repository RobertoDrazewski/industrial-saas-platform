const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Telemetry = sequelize.define('Telemetry', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  device_id: { 
    type: DataTypes.INTEGER, 
    allowNull: false,
    // Comentamos temporalmente 'references' si te da error de integridad, 
    // pero lo ideal es que el dispositivo exista en la tabla 'devices'.
    references: {
      model: 'devices', 
      key: 'id'
    },
    onUpdate: 'CASCADE',
    onDelete: 'CASCADE'
  },
  company_id: { 
    type: DataTypes.INTEGER, 
    allowNull: false 
  },
  type: { 
    type: DataTypes.STRING, 
    allowNull: false,
    defaultValue: 'IA_PREDICTION'
  },
  value: { 
    type: DataTypes.FLOAT, 
    allowNull: false 
  },
  unit: { 
    type: DataTypes.STRING,
    defaultValue: '%'
  }
}, { 
  timestamps: true,      // Crea automáticamente createdAt y updatedAt
  tableName: 'telemetries', 
  freezeTableName: true, // Evita que Sequelize cambie el nombre a plural/singular
  underscored: false     // Importante: mantiene el formato camelCase (createdAt)
});

module.exports = Telemetry;