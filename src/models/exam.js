import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database.js';
import { Course } from './course.js';
import { User } from './user.js';

class Exam extends Model {}

Exam.init({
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
  duration: {
    type: DataTypes.INTEGER, // Duration in minutes
    allowNull: false
  },
  passingScore: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: 0,
      max: 100
    }
  },
  totalMarks: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: 1
    }
  },
  examType: {
    type: DataTypes.ENUM('mcq', 'coding', 'short_answer', 'mixed'),
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('draft', 'pending', 'approved', 'rejected'),
    defaultValue: 'draft'
  },
  isProctored: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  requiresScreenSharing: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  requiresMicrophone: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  requiresCamera: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  createdBy: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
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
  modelName: 'Exam',
  tableName: 'exams'
});

// Exam belongs to a course
Exam.belongsTo(Course, { foreignKey: 'courseId' });
Course.hasMany(Exam, { foreignKey: 'courseId' });

// Exam belongs to a creator (educator)
Exam.belongsTo(User, { as: 'creator', foreignKey: 'createdBy' });

// Exam can be approved by an admin
Exam.belongsTo(User, { as: 'approver', foreignKey: 'approvedBy' });

// Question model
class ExamQuestion extends Model {}

ExamQuestion.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  examId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'exams',
      key: 'id'
    }
  },
  questionText: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  questionType: {
    type: DataTypes.ENUM('mcq', 'coding', 'short_answer'),
    allowNull: false
  },
  options: {
    type: DataTypes.JSONB,
    allowNull: true // For MCQ questions
  },
  correctAnswer: {
    type: DataTypes.JSONB,
    allowNull: true // For MCQ (array of correct indices) or coding (expected output)
  },
  marks: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: 1
    }
  },
  order: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  }
}, {
  sequelize,
  modelName: 'ExamQuestion',
  tableName: 'exam_questions'
});

// Exam has many questions
Exam.hasMany(ExamQuestion, { foreignKey: 'examId' });
ExamQuestion.belongsTo(Exam, { foreignKey: 'examId' });

// Student Exam Attempt
class ExamAttempt extends Model {}

ExamAttempt.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  examId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'exams',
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
  startTime: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  },
  endTime: {
    type: DataTypes.DATE,
    allowNull: true
  },
  score: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  status: {
    type: DataTypes.ENUM('in_progress', 'completed', 'timed_out', 'submitted'),
    defaultValue: 'in_progress'
  },
  answers: {
    type: DataTypes.JSONB,
    defaultValue: []
  },
  isProctorFlagged: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  proctorNotes: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  sequelize,
  modelName: 'ExamAttempt',
  tableName: 'exam_attempts'
});

// User has many exam attempts
User.hasMany(ExamAttempt, { foreignKey: 'userId' });
ExamAttempt.belongsTo(User, { foreignKey: 'userId' });

// Exam has many attempts
Exam.hasMany(ExamAttempt, { foreignKey: 'examId' });
ExamAttempt.belongsTo(Exam, { foreignKey: 'examId' });

export { Exam, ExamQuestion, ExamAttempt };