import { DataTypes, ValidationError } from 'sequelize';
import { randomBytes, scryptSync } from 'node:crypto';
import { sequelize } from '../connection.js';

// Part 1 - Define Users using sequelize.define():
// id (PK, auto increment), name (VARCHAR), email (VARCHAR, unique),
// password (VARCHAR), role (ENUM: user, admin), createdAt, updatedAt.
export const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    // Must implement 1: Apply built-in validation to validate the email format.
    validate: {
      isEmail: { msg: 'Invalid email format.' },
    },
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      // Must implement 2: Add a custom validation method "checkPasswordLength"
      // that ensures the password length is greater than 6 characters.
      checkPasswordLength(value) {
        if (typeof value !== 'string' || value.length <= 6) {
          throw new Error('Password must be longer than 6 characters.');
        }
      },
    },
  },
  role: {
    type: DataTypes.ENUM('user', 'admin'),
    defaultValue: 'user',
    allowNull: false,
  },
}, {
  tableName: 'Users',
  timestamps: true, // Sequelize adds createdAt and updatedAt automatically.
  hooks: {
    // Must implement 3: Add "checkNameLength" to a beforeCreate hook
    // to ensure the name of the user is greater than 2 characters.
    beforeCreate: function checkNameLength(user) {
      if (typeof user.name !== 'string' || user.name.trim().length <= 2) {
        throw new ValidationError('Name must be longer than 2 characters.');
      }
    },
    // Store a salted password hash instead of plaintext after validation.
    beforeSave(user) {
      if (user.changed('password')) {
        user.password = hashPassword(user.password);
      }
    },
  },
});

export function hashPassword(password) {
  const salt = randomBytes(16).toString('hex');
  return salt + ':' + scryptSync(password, salt, 64).toString('hex');
}
