# TypeRedis Server

一个用 TypeScript 实现的轻量级 Redis 服务器。

## 功能特性

- 支持基本的 Redis 命令：PING、SET、GET
- 基于 RESP (Redis Serialization Protocol) 协议
- 高性能异步处理
- 完整的日志记录系统
- 配置文件支持
- 优雅关闭机制
- 性能监控和统计
- 可扩展的命令架构

## 快速开始

### 安装依赖

```bash
npm install
```

### 构建项目

```bash
npm run build
```

### 启动服务器

```bash
npm start
```

或者在开发模式下运行（支持热重载）：

```bash
npm run dev
```

服务器默认监听端口 6379。

### 运行测试

```bash
npm test
```

## 配置

配置文件位于 `config/` 目录下：

- `default.json` - 默认配置
- `development.json` - 开发环境配置
- `production.json` - 生产环境配置

可以通过环境变量覆盖配置：

- `NODE_ENV` - 环境名称（development、production等）
- `SERVER_PORT` - 服务器端口
- `LOGGER_LEVEL` - 日志级别

## 支持的命令

### PING

```bash
PING [message]
```

- 不带参数时返回 "PONG"
- 带参数时返回参数内容

### SET

```bash
SET key value
```

- 设置键值对
- 成功时返回 "OK"

### GET

```bash
GET key
```

- 获取指定键的值
- 如果键存在，返回对应的值
- 如果键不存在，返回 "(nil)"

## 架构设计

### 模块结构

```
src/
├── commands/          # 命令实现
├── __tests__/         # 测试文件
├── logger.ts          # 日志系统
├── metrics.ts         # 性能监控
├── config.ts          # 配置管理
├── resp.ts            # RESP 协议处理
├── network.ts         # 网络层管理
├── gracefulShutdown.ts # 优雅关闭
├── redis.ts           # Redis 服务核心
├── commands/
│   ├── command.ts     # 命令接口
│   ├── commandFactory.ts # 命令工厂
│   ├── ping.ts        # PING 命令实现
│   ├── set.ts         # SET 命令实现
│   └── get.ts         # GET 命令实现
└── server.ts          # 服务器入口
```

### 命令扩展

要添加新的 Redis 命令：

1. 在 `src/commands/` 目录下创建新的命令类
2. 实现 `Command` 接口
3. 在服务器启动时注册命令：

```typescript
import { MyNewCommand } from './commands/myNewCommand';
import { redisServer } from './server';

// 注册新命令
redisServer.registerNewCommand('MYCOMMAND', MyNewCommand, false);
```

## 性能监控

服务器内置性能监控功能，包括：

- 命令执行次数统计
- 命令平均执行时间
- 慢命令检测和记录

## 日志系统

使用 Winston 日志库，支持：

- 多级别日志记录（error、warn、info、debug）
- 文件日志轮转
- 控制台彩色输出
- 结构化日志格式

日志文件位于 `logs/` 目录下：

- `error.log` - 错误日志
- `combined.log` - 组合日志

## 测试

项目包含完整的单元测试，使用 Jest 测试框架。

运行测试：

```bash
npm test
```

运行测试并监听文件变化：

```bash
npm run test:watch
```

## 许可证

MIT