import * as winston from 'winston';
import * as fs from 'fs';
import * as path from 'path';
import { config } from './config';

// 确保日志目录存在
const logDir = path.join(process.cwd(), 'logs');
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, { recursive: true });
}

// 解析日志文件大小
function parseFileSize(size: string): number {
  const units: { [key: string]: number } = {
    'B': 1,
    'KB': 1024,
    'MB': 1024 * 1024,
    'GB': 1024 * 1024 * 1024
  };
  
  const match = size.match(/^(\d+)([KMGT]?B)$/i);
  if (!match) {
    return 5 * 1024 * 1024; // 默认5MB
  }
  
  const num = parseInt(match[1]);
  const unit = match[2].toUpperCase();
  return num * (units[unit] || 1024 * 1024);
}

// 创建日志记录器
const logger = winston.createLogger({
  level: config.logger.level,
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  defaultMeta: { service: 'type-redis-server' },
  transports: [
    // 错误日志文件
    new winston.transports.File({ 
      filename: config.logger.file.error,
      level: 'error',
      maxsize: parseFileSize(config.logger.file.maxSize),
      maxFiles: config.logger.file.maxFiles
    }),
    
    // 组合日志文件
    new winston.transports.File({ 
      filename: config.logger.file.combined,
      maxsize: parseFileSize(config.logger.file.maxSize),
      maxFiles: config.logger.file.maxFiles
    }),
    
    // 控制台输出
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple()
      )
    })
  ]
});

export default logger;