import User from './User.js';
import Store from './Store.js';
import Product from './Product.js';

// Associations
Store.hasMany(Product, {
  foreignKey: 'storeId',
  as: 'products',
  onDelete: 'CASCADE'
});

Product.belongsTo(Store, {
  foreignKey: 'storeId',
  as: 'store'
});

export { User, Store, Product };