import winston from 'winston';
import chalk from 'chalk';

// Custom format for console output with colors
const consoleFormat = winston.format.printf((info) => {
  const { level, message, method, url, status, timestamp } = info;
  const time = chalk.gray(timestamp || new Date().toISOString());
  const methodColorFn = getMethodColor(method);
  const statusColorFn = getStatusColor(status);
  
  let logMessage = `${time} `;
  
  if (method && url) {
    logMessage += `${methodColorFn(method.padEnd(7))} ${chalk.cyan(url)} `;
  }
  
  if (status) {
    logMessage += `${statusColorFn(status)} `;
  }
  
  logMessage += message || info.message || '';
  
  return logMessage;
});

// Color functions for HTTP methods
const getMethodColor = (method) => {
  if (!method) return chalk.white;
  
  const methodUpper = method.toUpperCase();
  switch (methodUpper) {
    case 'GET':
      return chalk.green;
    case 'POST':
      return chalk.blue;
    case 'PUT':
      return chalk.yellow;
    case 'PATCH':
      return chalk.magenta;
    case 'DELETE':
      return chalk.red;
    default:
      return chalk.white;
  }
};

// Color functions for HTTP status codes
const getStatusColor = (status) => {
  if (!status) return chalk.white;
  
  const statusNum = parseInt(status);
  if (statusNum >= 200 && statusNum < 300) {
    return chalk.green;
  } else if (statusNum >= 300 && statusNum < 400) {
    return chalk.yellow;
  } else if (statusNum >= 400 && statusNum < 500) {
    return chalk.red;
  } else if (statusNum >= 500) {
    return chalk.red.bold;
  }
  return chalk.white;
};

// Create logger instance
const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    winston.format.errors({ stack: true }),
    winston.format.splat(),
    winston.format.json()
  ),
  defaultMeta: { service: 'token-api' },
  transports: [
    // Write all logs to console
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        consoleFormat
      )
    })
  ]
});

// Middleware to log API requests
export const logRequest = (req, res, next) => {
  const start = Date.now();
  
  // Log request
  const methodColorFn = getMethodColor(req.method);
  const methodColored = methodColorFn(req.method.padEnd(7));
  const urlColored = chalk.cyan(req.originalUrl || req.url);
  logger.info(`${methodColored} ${urlColored}`, {
    method: req.method,
    url: req.originalUrl || req.url,
    ip: req.ip || req.connection.remoteAddress,
  });
  
  // Override res.json to log response
  const originalJson = res.json.bind(res);
  res.json = function (body) {
    const duration = Date.now() - start;
    const statusColorFn = getStatusColor(res.statusCode);
    const statusColored = statusColorFn(String(res.statusCode));
    const methodColored = methodColorFn(req.method.padEnd(7));
    const urlColored = chalk.cyan(req.originalUrl || req.url);
    
    logger.info(`${methodColored} ${urlColored} ${statusColored} ${chalk.gray(`${duration}ms`)}`, {
      method: req.method,
      url: req.originalUrl || req.url,
      status: res.statusCode,
      duration: `${duration}ms`,
    });
    
    return originalJson(body);
  };
  
  next();
};

export default logger;

