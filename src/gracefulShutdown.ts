import logger from './logger';
import { NetworkManager } from './network';

class GracefulShutdown {
  private networkManager: NetworkManager | null = null;
  private shutdownInProgress = false;

  public initialize(networkManager: NetworkManager): void {
    this.networkManager = networkManager;
    
    // 监听退出信号
    process.on('SIGTERM', () => this.handleSignal('SIGTERM'));
    process.on('SIGINT', () => this.handleSignal('SIGINT'));
    
    // 监听未捕获异常
    process.on('uncaughtException', (error) => {
      logger.error('Uncaught exception', { error });
      this.shutdown(1);
    });
    
    // 监听未处理的Promise拒绝
    process.on('unhandledRejection', (reason, promise) => {
      logger.error('Unhandled promise rejection', { reason, promise });
      this.shutdown(1);
    });
  }

  private handleSignal(signal: string): void {
    logger.info(`Received ${signal}, starting graceful shutdown`);
    this.shutdown(0);
  }

  private async shutdown(exitCode: number): Promise<void> {
    if (this.shutdownInProgress) {
      return;
    }
    
    this.shutdownInProgress = true;
    
    try {
      logger.info('Shutting down server gracefully...');
      
      // 在这里可以添加其他清理逻辑
      // 例如：关闭数据库连接、清理临时文件等
      
      logger.info('Server shutdown completed');
      process.exit(exitCode);
    } catch (error) {
      logger.error('Error during shutdown', { error });
      process.exit(1);
    }
  }
}

export default new GracefulShutdown();