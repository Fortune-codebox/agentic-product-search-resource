import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Product = sequelize.define('Product', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  storeId:     { type: DataTypes.UUID, allowNull: false },
  name:        { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT },
  category:    { type: DataTypes.STRING, allowNull: false },
  tags: {
    type: DataTypes.JSON,          // ← MySQL replacement for ARRAY
    allowNull: false,
    defaultValue: []
  },
  price:       { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  currency:    { type: DataTypes.STRING(3), allowNull: false, defaultValue: 'USD' },
  inStock:     { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true }
}, {
  tableName: 'products',
  timestamps: true,
  indexes: [
    { fields: ['storeId'] },
    { fields: ['category'] },
    { fields: ['price'] }
  ]
});

export default Product;