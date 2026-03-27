const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  email: { 
    type: DataTypes.STRING, 
    unique: true, 
    allowNull: false,
    validate: { isEmail: true }
  },
  password: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  role: { 
    type: DataTypes.ENUM('admin', 'operator', 'viewer'), 
    defaultValue: 'viewer' 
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
  underscored: false,    
  tableName: 'users',    
  freezeTableName: true  
});

// 💡 AÑADE ESTO: Relación lógica para que Sequelize entienda la jerarquía
User.associate = (models) => {
  User.belongsTo(models.Company, { foreignKey: 'company_id', as: 'company' });
};

module.exports = User;