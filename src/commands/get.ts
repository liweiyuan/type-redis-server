import logger from '../logger';
import metrics from '../metrics';
import { Command } from './command';

export class GetCommand implements Command {
  private store: Map<string, string>;

  constructor(store: Map<string, string>) {
    this.store = store;
  }

  public getName(): string {
    return 'GET';
  }

  public execute(args: string[]): string {
    if (args.length !== 1) {
      logger.warn('GET command with incorrect number of arguments', { args });
      return 'ERR wrong number of arguments for \'get\' command';
    }
    const [key] = args;
    const value = this.store.get(key);
    if (value !== undefined) {
      logger.debug(`GET command - key found`, { key, value: value.substring(0, 50) + (value.length > 50 ? '...' : '') });
    } else {
      logger.debug(`GET command - key not found`, { key });
    }
    return value !== undefined ? value : '(nil)';
  }
}