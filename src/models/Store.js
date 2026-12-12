import { DataTypes, Model } from "sequelize";

export default (sequelize) => {
  class Store extends Model {
    static associate(models) {
      Store.hasMany(models.Product, {
        foreignKey: "storeId",
        as: "products",
        onDelete: "CASCADE",
      });
    }
  }

  Store.init({
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    slug: { type: DataTypes.STRING, allowNull: false, unique: true },
    description: { type: DataTypes.TEXT },
    address: { type: DataTypes.STRING },
    latitude: { type: DataTypes.DECIMAL(10, 7) },
    longitude: { type: DataTypes.DECIMAL(10, 7) },
    isActive: { type: DataTypes.BOOLEAN, defaultValue: true },
  }, {
    sequelize,
    modelName: "Store",
    tableName: "stores",
    timestamps: true,
    indexes: [
      { fields: ["slug"], unique: true },
      { fields: ["latitude", "longitude"] },
    ],
  });

  return Store;
};