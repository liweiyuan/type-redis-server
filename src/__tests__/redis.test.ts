import { RedisServer } from '../redis';

describe('RedisServer', () => {
  let redisServer: RedisServer;

  beforeEach(() => {
    redisServer = new RedisServer();
  });

  describe('PING command', () => {
    test('should respond with PONG when no arguments provided', () => {
      const result = redisServer.handleCommand(['PING']);
      expect(result).toBe('PONG');
    });

    test('should respond with the provided message', () => {
      const result = redisServer.handleCommand(['PING', 'Hello']);
      expect(result).toBe('Hello');
    });
  });

  describe('SET command', () => {
    test('should set a key-value pair', () => {
      const result = redisServer.handleCommand(['SET', 'key', 'value']);
      expect(result).toBe('OK');
    });

    test('should return error when insufficient arguments provided', () => {
      const result = redisServer.handleCommand(['SET', 'key']);
      expect(result).toContain('ERR wrong number of arguments');
    });
  });

  describe('GET command', () => {
    test('should get a previously set value', () => {
      redisServer.handleCommand(['SET', 'key', 'value']);
      const result = redisServer.handleCommand(['GET', 'key']);
      expect(result).toBe('value');
    });

    test('should return (nil) for non-existent key', () => {
      const result = redisServer.handleCommand(['GET', 'nonexistent']);
      expect(result).toBe('(nil)');
    });

    test('should return error when incorrect number of arguments provided', () => {
      const result = redisServer.handleCommand(['GET']);
      expect(result).toContain('ERR wrong number of arguments');
    });
  });

  describe('Unknown command', () => {
    test('should return error for unknown command', () => {
      const result = redisServer.handleCommand(['UNKNOWN']);
      expect(result).toBe('ERR unknown command');
    });
  });
});