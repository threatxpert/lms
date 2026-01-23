import jwt from 'jsonwebtoken';
import { ApiError } from '../utils/apiError.js';
import { User } from '../models/user.js';

/**
 * Authenticate user based on JWT token
 */
const authenticate = async (req, res, next) => {
  try {
    // Get token from Authorization header
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return next(new ApiError(401, 'Access denied. No token provided.'));
    }
    
    const token = authHeader.split(' ')[1];
    
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Find user with the ID from token
    const user = await User.findByPk(decoded.id);
    
    if (!user) {
      return next(new ApiError(401, 'Invalid token. User not found.'));
    }
    
    // Check if token was issued before password change
    if (user.passwordChangedAt && decoded.iat < user.passwordChangedAt.getTime() / 1000) {
      return next(new ApiError(401, 'Password changed recently. Please log in again.'));
    }
    
    // Attach user to request object
    req.user = user;
    
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return next(new ApiError(401, 'Invalid token.'));
    }
    if (error.name === 'TokenExpiredError') {
      return next(new ApiError(401, 'Token expired.'));
    }
    next(error);
  }
};

/**
 * Restrict access based on user roles
 * @param {...string} roles - Allowed roles
 */
const restrictTo = (...roles) => {
  return (req, res, next) => {
    // If user is admin, allow always
    if (req.user.role === 'admin') {
      return next();
    }

    // Otherwise, check if user's role is in allowed roles
    if (!roles.includes(req.user.role)) {
      return next(
        new ApiError(403, 'You do not have permission to perform this action')
      );
    }
    next();
  };
};

/**
 * Check if user is a ThreatXpert admin
 */
const isThreatXpertAdmin = (req, res, next) => {
  const { email, role } = req.user;
  
  if (role !== 'admin' || !email.endsWith('@threatxpert.com')) {
    return next(
      new ApiError(403, 'Only ThreatXpert admins can perform this action')
    );
  }
  
  next();
};

export { authenticate, restrictTo, isThreatXpertAdmin };