import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Store = sequelize.define('Store', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  name: { 
    type: DataTypes.STRING, 
    allowNull: false
  },
  slug: { 
    type: DataTypes.STRING, 
    allowNull: false, 
    unique: true 
 },
  description: { 
    type: DataTypes.TEXT 
  },
  address: { 
    type: DataTypes.STRING 
  },
  latitude: { 
    type: DataTypes.DECIMAL(10, 7) 
  },
  longitude: { 
    type: DataTypes.DECIMAL(10, 7) 
  },
  isActive: { 
    type: DataTypes.BOOLEAN, 
    allowNull: false, 
    defaultValue: true 
  }
}, {
  tableName: 'stores',
  timestamps: true,
  indexes: [
    { fields: ['latitude', 'longitude'] }
  ]
});

export default Store;