import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database.js';
import { User } from './user.js';
import { Course } from './course.js';

class CartItem extends Model {}

CartItem.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  courseId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'courses',
      key: 'id'
    }
  },
  addedAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  sequelize,
  modelName: 'CartItem',
  tableName: 'cart_items',
  indexes: [
    {
      unique: true,
      fields: ['userId', 'courseId']
    }
  ]
});

// User has many cart items
User.hasMany(CartItem, { foreignKey: 'userId' });
CartItem.belongsTo(User, { foreignKey: 'userId' });

// Cart item belongs to a course
CartItem.belongsTo(Course, { foreignKey: 'courseId' });
Course.hasMany(CartItem, { foreignKey: 'courseId' });

export { CartItem };