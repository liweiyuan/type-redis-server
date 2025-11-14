import logger from '../logger';
import metrics from '../metrics';
import { Command } from './command';

export class PingCommand implements Command {
  public getName(): string {
    return 'PING';
  }

  public execute(args: string[]): string {
    if (args.length === 0) {
      logger.debug('PING command without arguments');
      return 'PONG';
    }
    logger.debug(`PING command with message: ${args[0]}`);
    return args[0];
  }
}