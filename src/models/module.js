import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database.js';
import { Course } from './course.js';
import { User } from './user.js';

class Module extends Model {}

Module.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  courseId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'courses',
      key: 'id'
    }
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  videoLink: {
    type: DataTypes.STRING,
    allowNull: true
  },
  order: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  status: {
    type: DataTypes.ENUM('draft', 'pending', 'published', 'rejected'),
    defaultValue: 'draft'
  },
  approvedBy: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  rejectionReason: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  sequelize,
  modelName: 'Module',
  tableName: 'modules'
});

// Association: Module belongs to Course
Module.belongsTo(Course, { foreignKey: 'courseId' });
Course.hasMany(Module, { foreignKey: 'courseId', as: 'modules' });

// Module can be approved by an admin
Module.belongsTo(User, { as: 'approver', foreignKey: 'approvedBy' });

export { Module };