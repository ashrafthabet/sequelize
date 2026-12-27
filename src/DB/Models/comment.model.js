import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../connection.js';

// Part 1 - Define Comments using Model.init():
// id (PK, auto increment), content (TEXT), postId (FK to Posts),
// userId (FK to Users), createdAt, updatedAt.
export class Comment extends Model {}

Comment.init({
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  content: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  postId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
}, {
  sequelize,
  modelName: 'Comment',
  tableName: 'Comments',
  timestamps: true,
});
