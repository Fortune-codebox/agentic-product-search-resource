import { DataTypes } from 'sequelize';

export async function up({ context: qi }) {
  await qi.createTable('stores', {
    id:          { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    name:        { type: DataTypes.STRING, allowNull: false },
    slug:        { type: DataTypes.STRING, allowNull: false, unique: true },
    description: { type: DataTypes.TEXT },
    address:     { type: DataTypes.STRING },
    latitude:    { type: DataTypes.DECIMAL(10, 7) },
    longitude:   { type: DataTypes.DECIMAL(10, 7) },
    isActive:    { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
    createdAt:   { type: DataTypes.DATE, allowNull: false },
    updatedAt:   { type: DataTypes.DATE, allowNull: false }
  });
  await qi.addIndex('stores', ['latitude', 'longitude'], { name: 'stores_lat_lng_idx' });
}

export async function down({ context: qi }) {
  await qi.dropTable('stores');
}