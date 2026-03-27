const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Company = sequelize.define('Company', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: { 
    type: DataTypes.STRING, 
    allowNull: false,
    unique: true 
  },
  plan: { 
    type: DataTypes.ENUM('free', 'pro', 'enterprise'), 
    defaultValue: 'free' 
  },
  status: { 
    type: DataTypes.ENUM('active', 'inactive'), 
    defaultValue: 'active' 
  }
}, { 
  timestamps: true,
  underscored: false,
  tableName: 'companies',    // 👈 Forzamos minúsculas
  freezeTableName: true      // 👈 Evitamos que Sequelize invente nombres
});

module.exports = Company;