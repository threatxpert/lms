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

    logger.info(`Registration attempt for email: ${email} with role: ${role}`);

    if (role === 'admin' && !email.endsWith('@threatxpert.com')) {
      logger.warn(`Admin registration attempt with invalid domain: ${email}`);
      throw new Error('Admin emails must use the @threatxpert.com domain');
    }

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      logger.warn(`Registration attempt with existing email: ${email}`);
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

    logger.info(`User registered successfully: ${user.id} (${email})`);

    const token = generateToken(user.id);

    sendResponse(res, 201, 'User registered successfully', {
      token,
      user: user.getProfile()
    });
  } catch (error) {
    logger.error(`Registration error: ${error.message}`);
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

    logger.info(`Login attempt for email: ${email}`);

    if (!email || !password) {
      logger.warn(`Login attempt with missing credentials`);
      return next(new ApiError(400, 'Please provide email and password'));
    }

    const user = await User.findOne({ where: { email } });

    if (!user || !(await user.checkPassword(password))) {
      logger.warn(`Login failed for email: ${email} - Invalid credentials`);
      return next(new ApiError(401, 'Invalid email or password'));
    }

    if (user.role === 'educator' && !user.isApproved) {
      logger.warn(`Login attempt by unapproved educator: ${email}`);
      return next(
        new ApiError(403, 'Your educator account is pending approval')
      );
    }

    logger.info(`User logged in successfully: ${user.id} (${email})`);

    const token = generateToken(user.id);

    sendResponse(res, 200, 'Login successful', {
      token,
      user: user.getProfile()
    });
  } catch (error) {
    logger.error(`Login error: ${error.message}`);
    next(error);
  }
};

/**
 * Get current user profile
 * @route GET /api/auth/me
 */
const getCurrentUser = async (req, res, next) => {
  try {
    logger.debug(`Fetching profile for user: ${req.user.id}`);
    sendResponse(res, 200, 'User profile retrieved', {
      user: req.user.getProfile()
    });
  } catch (error) {
    logger.error(`Error fetching user profile: ${error.message}`);
    next(error);
  }
};

/**
 * Update user password
 * @route PUT /api/auth/update-password
 */
const updatePassword = async (req, res, next) => {
  try {
    logger.info(`Password update attempt for user: ${req.user.id}`);

    const user = await User.findByPk(req.user.id);

    if (!(await user.checkPassword(currentPassword))) {
      logger.warn(`Password update failed for user: ${req.user.id} - Wrong current password`);
      return next(new ApiError(401, 'Current password is incorrect'));
    }

    user.password = newPassword;
    await user.save();

    logger.info(`Password updated successfully for user: ${req.user.id}`);

    const token = generateToken(user.id);

    sendResponse(res, 200, 'Password updated successfully', {
      token,
      user: user.getProfile()
    });
  } catch (error) {
    logger.error(`Password update error: ${error.message}`);
    next(error);
  }
};

/**
 * Update user profile
 * @route POST /api/auth/update-user
 */
const updateUser = async (req, res, next) => {
  try {
    const { name, email, role } = req.body;

    logger.info(`Profile update attempt for user: ${req.user.id}`);

    const user = await User.findByPk(req.user.id);

    // Admin domain enforcement
    if (role === 'admin' && !email.endsWith('@threatxpert.com')) {
      logger.warn(`Admin role update attempt with invalid domain: ${email}`);
      return next(
        new ApiError(400, 'Admin emails must use the @threatxpert.com domain')
      );
    }

    // Prevent role escalation unless user is admin
    if (role && req.user.role !== 'admin' && role !== user.role) {
      logger.warn(`Unauthorized role escalation attempt by user: ${req.user.id}`);
      return next(new ApiError(403, 'You are not allowed to change your role'));
    }

    if (email && email !== user.email) {
      const emailExists = await User.findOne({ where: { email } });
      if (emailExists) {
        logger.warn(`Profile update failed - email already in use: ${email}`);
        return next(new ApiError(400, 'Email already in use'));
      }
      user.email = email;
    }

    if (name) user.name = name;
    if (role) user.role = role;

    await user.save();

    logger.info(`User profile updated successfully: ${req.user.id}`);

    sendResponse(res, 200, 'User updated successfully', {
      user: user.getProfile()
    });
  } catch (error) {
    logger.error(`Profile update error: ${error.message}`);
    next(error);
  }
};

/**
 * Logout user (client-side token removal, this is just for consistency)
 * @route POST /api/auth/logout
 */
const logout = async (req, res, next) => {
  try {
    logger.info(`Logout request from user: ${req.user?.id || 'unknown'}`);
    sendResponse(res, 200, 'Logged out successfully');
  } catch (error) {
    logger.error(`Logout error: ${error.message}`);
    next(error);
  }
};

export {
  register,
  login,
  getCurrentUser,
  updatePassword,
  updateUser,
  logout
};