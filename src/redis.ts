import logger from './logger';
import metrics from './metrics';
import { Command } from './commands/command';
import { CommandFactory } from './commands/commandFactory';
import { PingCommand } from './commands/ping';
import { SetCommand } from './commands/set';
import { GetCommand } from './commands/get';

export class RedisServer {
  private store: Map<string, string> = new Map();
  private commandFactory: CommandFactory;

  constructor() {
    this.commandFactory = new CommandFactory(this.store);
    
    // 注册默认命令
    this.registerDefaultCommands();
    
    // 初始化时创建所有支持的命令实例
    const supportedCommands = this.commandFactory.getSupportedCommands();
    logger.debug(`Initialized RedisServer with commands: ${supportedCommands.join(', ')}`);
  }

  private registerDefaultCommands(): void {
    this.commandFactory.registerCommand('PING', PingCommand, false);
    this.commandFactory.registerCommand('SET', SetCommand, true);
    this.commandFactory.registerCommand('GET', GetCommand, true);
  }

  public handleCommand(command: string[]): string | null {
    const [cmd, ...args] = command;
    const upperCmd = cmd.toUpperCase();
    
    // 记录命令处理开始
    logger.debug(`Processing command: ${cmd}`, { args });
    const startTime = metrics.recordCommandStart();
    
    try {
      // 创建并执行命令
      const commandHandler = this.commandFactory.createCommand(upperCmd);
      if (commandHandler) {
        return commandHandler.execute(args);
      } else {
        logger.warn(`Unknown command received: ${cmd}`, { args });
        return 'ERR unknown command';
      }
    } finally {
      // 记录命令处理结束
      metrics.recordCommandEnd(upperCmd, startTime);
    }
  }
  
  // 提供注册新命令的方法，供外部扩展使用
  public registerNewCommand(name: string, commandConstructor: new (...args: any[]) => Command, needsStore: boolean = false): void {
    this.commandFactory.registerCommand(name, commandConstructor, needsStore);
    logger.info(`Registered new command: ${name}`);
  }
}