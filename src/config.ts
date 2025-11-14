import * as fs from 'fs';
import * as path from 'path';

// 定义配置接口
export interface ServerConfig {
  port: number;
}

export interface LoggerFileConfig {
  error: string;
  combined: string;
  maxSize: string;
  maxFiles: number;
}

export interface LoggerConfig {
  level: string;
  file: LoggerFileConfig;
}

export interface AppConfig {
  server: ServerConfig;
  logger: LoggerConfig;
}

// 获取当前环境
function getEnvironment(): string {
  return process.env.NODE_ENV || 'development';
}

// 加载配置文件
function loadConfig(): AppConfig {
  const env = getEnvironment();
  const configDir = path.join(process.cwd(), 'config');
  
  // 加载默认配置
  const defaultConfigPath = path.join(configDir, 'default.json');
  if (!fs.existsSync(defaultConfigPath)) {
    throw new Error(`Default configuration file not found: ${defaultConfigPath}`);
  }
  
  let config = JSON.parse(fs.readFileSync(defaultConfigPath, 'utf-8'));
  
  // 加载环境特定配置
  const envConfigPath = path.join(configDir, `${env}.json`);
  if (fs.existsSync(envConfigPath)) {
    const envConfig = JSON.parse(fs.readFileSync(envConfigPath, 'utf-8'));
    config = { ...config, ...envConfig };
  }
  
  // 从环境变量覆盖配置
  if (process.env.SERVER_PORT) {
    config.server.port = parseInt(process.env.SERVER_PORT, 10);
  }
  
  if (process.env.LOGGER_LEVEL) {
    config.logger.level = process.env.LOGGER_LEVEL;
  }
  
  return config;
}

// 导出配置
export const config: AppConfig = loadConfig();