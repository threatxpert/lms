import { DataTypes, Model } from 'sequelize';
import bcrypt from 'bcrypt';
import { sequelize } from '../config/database.js';

class User extends Model {
  /**
   * Check if the provided password matches the user's password
   * @param {string} password - Password to check
   * @returns {boolean} - True if password matches
   */
  async checkPassword(password) {
    return await bcrypt.compare(password, this.password);
  }

  /**
   * Get user profile without sensitive data
   * @returns {Object} - User profile
   */
  getProfile() {
    const { id, name, email, role, isApproved, createdAt, updatedAt } = this;
    return { id, name, email, role, isApproved, createdAt, updatedAt };
  }
}

User.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true
    }
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false
  },
  role: {
    type: DataTypes.ENUM('admin', 'educator', 'student'),
    defaultValue: 'student'
  },
  isApproved: {
    type: DataTypes.BOOLEAN,
    defaultValue: false // Logic handled in hook
  },
  education: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  skills: {
    type: DataTypes.ARRAY(DataTypes.STRING),
    defaultValue: []
  },
  achievements: {
    type: DataTypes.JSONB,
    defaultValue: []
  },
  passwordChangedAt: {
    type: DataTypes.DATE,
    allowNull: true
  },
  passwordResetToken: {
    type: DataTypes.STRING,
    allowNull: true
  },
  passwordResetExpires: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  sequelize,
  modelName: 'User',
  tableName: 'users',
  hooks: {
    beforeSave: async (user) => {
      // Hash password if changed
      if (user.changed('password')) {
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(user.password, salt);

        if (!user.isNewRecord) {
          user.passwordChangedAt = new Date();
        }
      }

      // Validate admin email domain
      if (user.role === 'admin' && !user.email.endsWith('@threatxpert.com')) {
        throw new Error('Admin emails must use the @threatxpert.com domain');
      }
    },

    beforeCreate: (user) => {
      // Approve students and valid admins automatically
      if (
        user.role === 'student' ||
        (user.role === 'admin' && user.email.endsWith('@threatxpert.com'))
      ) {
        user.isApproved = true;
      } else {
        user.isApproved = false;
      }
    }
  }
});

export { User };