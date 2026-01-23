import { logger } from '../utils/logger.js';
import { ApiError } from '../utils/apiError.js';

/**
 * Global error handling middleware
 */
const errorHandler = (err, req, res, next) => {
  let error = err;
  
  // If error is not an instance of ApiError, convert it
  if (!(error instanceof ApiError)) {
    const statusCode = error.statusCode || error.status || 500;
    const message = error.message || 'Something went wrong';
    error = new ApiError(statusCode, message, null, err.stack);
  }
  
  // Log the error
  const logMessage = `[${req.method}] ${req.path} - ${error.statusCode}: ${error.message}`;
  if (error.statusCode >= 500) {
    logger.error(logMessage);
    logger.error(error.stack);
  } else {
    logger.warn(logMessage);
  }
  
  // Construct error response
  const response = {
    success: false,
    message: error.message,
    ...(process.env.NODE_ENV === 'development' && { stack: error.stack }),
  };
  
  // Include validation errors if any
  if (error.errors) {
    response.errors = error.errors;
  }
  
  return res.status(error.statusCode).json(response);
};

export { errorHandler };