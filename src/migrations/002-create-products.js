import { DataTypes } from 'sequelize';

export async function up({ context: qi }) {
  await qi.createTable('products', {
    id:          { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    storeId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: 'stores', key: 'id' },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE'
    },
    name:        { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    category:    { type: DataTypes.STRING, allowNull: false },
    tags:        { type: DataTypes.JSON, allowNull: false },   // no default in migration
    price:       { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    currency:    { type: DataTypes.STRING(3), allowNull: false, defaultValue: 'USD' },
    inStock:     { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
    createdAt:   { type: DataTypes.DATE, allowNull: false },
    updatedAt:   { type: DataTypes.DATE, allowNull: false }
  });

  await qi.addIndex('products', ['storeId'],  { name: 'products_store_id_idx' });
  await qi.addIndex('products', ['category'], { name: 'products_category_idx' });
  await qi.addIndex('products', ['price'],    { name: 'products_price_idx' });
}

export async function down({ context: qi }) {
  await qi.dropTable('products');
}