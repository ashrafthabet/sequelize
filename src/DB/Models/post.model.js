import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../connection.js';

// Part 1 - Define Posts using Model.init():
// id (PK, auto increment), title (VARCHAR), content (TEXT),
// userId (FK to Users), createdAt, updatedAt.
export class Post extends Model {}

Post.init({
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  content: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
}, {
  sequelize,
  modelName: 'Post',
  tableName: 'Posts',
  timestamps: true,
  // Must implement 1: Apply soft-delete (paranoid) to the post table.
  paranoid: true, // Adds deletedAt; destroy() performs a soft delete.
});
