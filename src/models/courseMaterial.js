import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database.js';
import { Course } from './course.js';

class CourseMaterial extends Model {}

CourseMaterial.init({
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
  type: {
    type: DataTypes.ENUM('video', 'pdf', 'ebook'),
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  filePath: {
    type: DataTypes.STRING,
    allowNull: false
  },
  isReadOnly: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  duration: {
    type: DataTypes.INTEGER, // Duration in minutes (for videos)
    allowNull: true
  },
  order: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  },
  status: {
    type: DataTypes.ENUM('draft', 'pending', 'approved', 'rejected'),
    defaultValue: 'draft'
  },
  rejectionReason: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  sequelize,
  modelName: 'CourseMaterial',
  tableName: 'course_materials'
});

// CourseMaterial belongs to a Course
CourseMaterial.belongsTo(Course, { foreignKey: 'courseId' });
Course.hasMany(CourseMaterial, { foreignKey: 'courseId', as: 'materials' });

export { CourseMaterial };