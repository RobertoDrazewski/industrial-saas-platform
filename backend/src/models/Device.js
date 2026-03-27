const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Device = sequelize.define('Device', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  // Nuevos campos para el Mapa del Dashboard
  latitude: {
    type: DataTypes.DECIMAL(10, 8),
    allowNull: true,
    comment: 'Latitud para ubicación en mapa (ej: Vaca Muerta)'
  },
  longitude: {
    type: DataTypes.DECIMAL(11, 8),
    allowNull: true,
    comment: 'Longitud para ubicación en mapa'
  },
  type: { 
    type: DataTypes.STRING,
    defaultValue: 'WELL' // Por defecto lo llamamos 'WELL' (Pozo)
  }, 
  status: { 
    // Añadimos 'alert' para cuando la IA detecte anomalías
    type: DataTypes.ENUM('active', 'inactive', 'maintenance', 'alert'), 
    defaultValue: 'active' 
  },
  company_id: { 
    type: DataTypes.INTEGER, 
    allowNull: false,
    references: {
      model: 'companies',
      key: 'id'
    }
  }
}, { 
  timestamps: true,
  tableName: 'devices',      
  freezeTableName: true,     
  underscored: false         
});

module.exports = Device;