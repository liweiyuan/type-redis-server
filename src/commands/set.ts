import logger from '../logger';
import metrics from '../metrics';
import { Command } from './command';

export class SetCommand implements Command {
  private store: Map<string, string>;

  constructor(store: Map<string, string>) {
    this.store = store;
  }

  public getName(): string {
    return 'SET';
  }

  public execute(args: string[]): string {
    if (args.length < 2) {
      logger.warn('SET command with insufficient arguments', { args });
      return "ERR wrong number of arguments for 'set' command";
    }
    const [key, value] = args;
    this.store.set(key, value);
    logger.info(`SET command executed`, { key, value: value.substring(0, 50) + (value.length > 50 ? '...' : '') });
    return 'OK';
  }
}