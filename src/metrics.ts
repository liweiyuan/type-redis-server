import logger from './logger';

class Metrics {
  private commandCount: Map<string, number> = new Map();
  private totalCommands = 0;
  private totalExecutionTime = 0;
  private slowCommands: Array<{command: string, time: number, timestamp: number}> = [];

  public recordCommandStart(): number {
    return Date.now();
  }

  public recordCommandEnd(command: string, startTime: number): void {
    const executionTime = Date.now() - startTime;
    
    // 更新命令计数
    const count = this.commandCount.get(command) || 0;
    this.commandCount.set(command, count + 1);
    
    // 更新总计数和执行时间
    this.totalCommands++;
    this.totalExecutionTime += executionTime;
    
    // 记录慢命令（超过100ms）
    if (executionTime > 100) {
      this.slowCommands.push({
        command,
        time: executionTime,
        timestamp: Date.now()
      });
      
      // 保持慢命令列表在100个以内
      if (this.slowCommands.length > 100) {
        this.slowCommands.shift();
      }
      
      logger.warn(`Slow command detected: ${command} took ${executionTime}ms`);
    }
    
    logger.debug(`Command ${command} executed in ${executionTime}ms`);
  }

  public getStats(): object {
    const averageExecutionTime = this.totalCommands > 0 ? 
      this.totalExecutionTime / this.totalCommands : 0;
    
    const commandStats: {[key: string]: number} = {};
    for (const [command, count] of this.commandCount.entries()) {
      commandStats[command] = count;
    }
    
    return {
      totalCommands: this.totalCommands,
      averageExecutionTime: Math.round(averageExecutionTime * 100) / 100,
      commandStats,
      slowCommands: this.slowCommands.slice(-10) // 最近10个慢命令
    };
  }

  public reset(): void {
    this.commandCount.clear();
    this.totalCommands = 0;
    this.totalExecutionTime = 0;
    this.slowCommands = [];
  }
}

export default new Metrics();