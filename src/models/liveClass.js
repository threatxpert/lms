import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database.js';
import { Course } from './course.js';
import { User } from './user.js';

class LiveClass extends Model {}

LiveClass.init({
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
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  scheduledDate: {
    type: DataTypes.DATE,
    allowNull: false
  },
  duration: {
    type: DataTypes.INTEGER, // Duration in minutes
    allowNull: false
  },
  meetingLink: {
    type: DataTypes.STRING,
    allowNull: true
  },
  createdBy: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  status: {
    type: DataTypes.ENUM('pending', 'approved', 'rejected', 'completed', 'cancelled'),
    defaultValue: 'pending'
  },
  approvedBy: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  recordingUrl: {
    type: DataTypes.STRING,
    allowNull: true
  },
  rejectionReason: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  reminderSent: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  }
}, {
  sequelize,
  modelName: 'LiveClass',
  tableName: 'live_classes'
});

// Live class belongs to a course
LiveClass.belongsTo(Course, { foreignKey: 'courseId' });
Course.hasMany(LiveClass, { foreignKey: 'courseId', as: 'liveClasses' });

// Live class belongs to a creator (educator)
LiveClass.belongsTo(User, { as: 'creator', foreignKey: 'createdBy' });

// Live class can be approved by an admin
LiveClass.belongsTo(User, { as: 'approver', foreignKey: 'approvedBy' });

// Live class attendance model
class ClassAttendance extends Model {}

ClassAttendance.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  liveClassId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'live_classes',
      key: 'id'
    }
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  joinedAt: {
    type: DataTypes.DATE,
    allowNull: true
  },
  leftAt: {
    type: DataTypes.DATE,
    allowNull: true
  },
  totalMinutesAttended: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  attendanceStatus: {
    type: DataTypes.ENUM('registered', 'attended', 'absent'),
    defaultValue: 'registered'
  }
}, {
  sequelize,
  modelName: 'ClassAttendance',
  tableName: 'class_attendances'
});

// Associations
LiveClass.hasMany(ClassAttendance, { foreignKey: 'liveClassId' });
ClassAttendance.belongsTo(LiveClass, { foreignKey: 'liveClassId' });

User.hasMany(ClassAttendance, { foreignKey: 'userId' });
ClassAttendance.belongsTo(User, { foreignKey: 'userId' });

export { LiveClass, ClassAttendance };