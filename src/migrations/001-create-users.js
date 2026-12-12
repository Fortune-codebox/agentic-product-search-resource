import { DataTypes } from 'sequelize';

export async function up({ context: qi }) {
  await qi.createTable('users', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    username:             { type: DataTypes.STRING, allowNull: false, unique: true },
    email:                { type: DataTypes.STRING, allowNull: false, unique: true },
    password:             { type: DataTypes.STRING, allowNull: false },
    role:                 { type: DataTypes.ENUM('user', 'admin', 'moderator'), allowNull: false, defaultValue: 'user' },
    avatar:               { type: DataTypes.STRING, allowNull: true },
    isActive:             { type: DataTypes.BOOLEAN, defaultValue: true },
    resetPasswordToken:   { type: DataTypes.STRING, allowNull: true },
    resetPasswordExpires: { type: DataTypes.DATE, allowNull: true },
    lastLogin:            { type: DataTypes.DATE, allowNull: true },
    createdAt:            { type: DataTypes.DATE, allowNull: false },
    updatedAt:            { type: DataTypes.DATE, allowNull: false },
  });
}

export async function down({ context: qi }) {
  await qi.dropTable('users');
}