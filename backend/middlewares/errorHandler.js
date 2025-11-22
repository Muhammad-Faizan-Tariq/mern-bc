import AppError from '../utils/AppError.js';
import logger from '../utils/logger.js';

const sendErrorDev = (err, res) => {
  const response = {
    success: false,
    error: err.message,
    stack: err.stack,
  };
  
  // Handle details - could be object or string
  if (err.details) {
    if (typeof err.details === 'object') {
      Object.assign(response, err.details);
    } else {
      response.details = err.details;
    }
  }
  
  res.status(err.statusCode).json(response);
};

const sendErrorProd = (err, res) => {
  // Operational, trusted error: send message to client
  if (err.isOperational) {
    const response = {
      success: false,
      error: err.message,
    };
    
    // Handle details - could be object or string
    if (err.details) {
      if (typeof err.details === 'object') {
        Object.assign(response, err.details);
      } else {
        response.details = err.details;
      }
    }
    
    res.status(err.statusCode).json(response);
  } else {
    // Programming or other unknown error: don't leak error details
    logger.error('ERROR 💥', err);
    res.status(500).json({
      success: false,
      error: 'Something went wrong!',
    });
  }
};

export default (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  if (process.env.NODE_ENV === 'development') {
    sendErrorDev(err, res);
  } else {
    sendErrorProd(err, res);
  }
};
