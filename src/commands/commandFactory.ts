import { Command } from './command';

// 命令构造函数类型
type CommandConstructor = new (...args: any[]) => Command;

export class CommandFactory {
  private store: Map<string, string>;
  private commandRegistry: Map<string, { constructor: CommandConstructor, needsStore: boolean }> = new Map();

  constructor(store: Map<string, string>) {
    this.store = store;
    this.registerDefaultCommands();
  }

  private registerDefaultCommands(): void {
    // 默认命令将在 RedisServer 初始化时注册
  }

  // 注册命令构造函数
  public registerCommand(name: string, constructor: CommandConstructor, needsStore: boolean = false): void {
    this.commandRegistry.set(name.toUpperCase(), { constructor, needsStore });
  }

  public createCommand(name: string): Command | null {
    const entry = this.commandRegistry.get(name.toUpperCase());
    if (entry) {
      const { constructor, needsStore } = entry;
      if (needsStore) {
        return new constructor(this.store);
      }
      return new constructor();
    }
    return null;
  }

  // 获取所有支持的命令名称
  public getSupportedCommands(): string[] {
    return Array.from(this.commandRegistry.keys());
  }
}