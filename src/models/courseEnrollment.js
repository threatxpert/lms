import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database.js';
import { User } from './user.js';
import { Course } from './course.js';

class CourseEnrollment extends Model {}

CourseEnrollment.init({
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
  enrollmentDate: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  completionPercentage: {
    type: DataTypes.DECIMAL(5, 2),
    defaultValue: 0,
    validate: {
      min: 0,
      max: 100
    }
  },
  lastAccessedAt: {
    type: DataTypes.DATE,
    allowNull: true
  },
  certificateIssued: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  certificateIssuedAt: {
    type: DataTypes.DATE,
    allowNull: true
  },
  certificateVerificationCode: {
    type: DataTypes.STRING,
    allowNull: true,
    unique: true
  },
  streak: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  lastStreakDate: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  sequelize,
  modelName: 'CourseEnrollment',
  tableName: 'course_enrollments',
  indexes: [
    {
      unique: true,
      fields: ['userId', 'courseId']
    }
  ]
});

// Main associations
User.belongsToMany(Course, { 
  through: CourseEnrollment,
  foreignKey: 'userId',
  as: 'enrolledCourses'
});

Course.belongsToMany(User, { 
  through: CourseEnrollment,
  foreignKey: 'courseId',
  as: 'enrolledStudents'
});

// 🔧 Add these so eager loading works properly
CourseEnrollment.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user'
});

CourseEnrollment.belongsTo(Course, {
  foreignKey: 'courseId',
  as: 'course'
});

export { CourseEnrollment };