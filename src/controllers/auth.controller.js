import jwt from 'jsonwebtoken';
import { User } from '../models/user.js';
import { ApiError } from '../utils/apiError.js';
import { sendResponse } from '../utils/sendResponse.js';
import { logger } from '../utils/logger.js';

/**
 * Generate JWT token for user
 * @param {string} id - User ID
 * @returns {string} JWT token
 */
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN
  });
};

/**
 * Register a new user
 * @route POST /api/auth/register
 */
const register = async (req, res, next) => {
  try {
    const { name, email, password, role = 'student' } = req.body;

    if (role === 'admin' && !email.endsWith('@threatxpert.com')) {
      throw new Error('Admin emails must use the @threatxpert.com domain');
    }

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return next(new ApiError(400, 'Email already in use'));
    }

    const status = role === 'admin' ? 'active' : 'pending';

    const user = await User.create({
      name,
      email,
      password,
      role,
      status
    });

    const token = generateToken(user.id);

    sendResponse(res, 201, 'User registered successfully', {
      token,
      user: user.getProfile()
    });
  } catch (error) {
    if (error.message === 'Admin emails must use the @threatxpert.com domain') {
      return next(new ApiError(400, error.message));
    }
    next(error);
  }
};

/**
 * Login user
 * @route POST /api/auth/login
 */
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return next(new ApiError(400, 'Please provide email and password'));
    }

    const user = await User.findOne({ where: { email } });

    if (!user || !(await user.checkPassword(password))) {
      return next(new ApiError(401, 'Invalid email or password'));
    }

    if (user.role === 'educator' && !user.isApproved) {
      return next(
        new ApiError(403, 'Your educator account is pending approval')
      );
    }

    const token = generateToken(user.id);

    sendResponse(res, 200, 'Login successful', {
      token,
      user: user.getProfile()
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get current user profile
 * @route GET /api/auth/me
 */
const getCurrentUser = async (req, res, next) => {
  try {
    sendResponse(res, 200, 'User profile retrieved', {
      user: req.user.getProfile()
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update user password
 * @route PUT /api/auth/update-password
 */
const updatePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;

    const user = await User.findByPk(req.user.id);

    if (!(await user.checkPassword(currentPassword))) {
      return next(new ApiError(401, 'Current password is incorrect'));
    }

    user.password = newPassword;
    await user.save();

    const token = generateToken(user.id);

    sendResponse(res, 200, 'Password updated successfully', {
      token,
      user: user.getProfile()
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update user profile
 * @route PUT /api/auth/update
 */
const updateUser = async (req, res, next) => {
  try {
    const { name, email, role } = req.body;

    const user = await User.findByPk(req.user.id);

    // Admin domain enforcement
    if (role === 'admin' && !email.endsWith('@threatxpert.com')) {
      return next(
        new ApiError(400, 'Admin emails must use the @threatxpert.com domain')
      );
    }

    // Prevent role escalation unless user is admin
    if (role && req.user.role !== 'admin' && role !== user.role) {
      return next(new ApiError(403, 'You are not allowed to change your role'));
    }

    if (email && email !== user.email) {
      const emailExists = await User.findOne({ where: { email } });
      if (emailExists) {
        return next(new ApiError(400, 'Email already in use'));
      }
      user.email = email;
    }

    if (name) user.name = name;
    if (role) user.role = role;

    await user.save();

    sendResponse(res, 200, 'User updated successfully', {
      user: user.getProfile()
    });
  } catch (error) {
    next(error);
  }
};

export {
  register,
  login,
  getCurrentUser,
  updatePassword,
  updateUser
};