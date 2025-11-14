import * as net from 'net';
import { RedisServer } from './redis';
import { parseRESP, formatRESP } from './resp';
import logger from './logger';

export class NetworkManager {
  private server: RedisServer;
  private tcpServer: net.Server;

  constructor() {
    this.server = new RedisServer();
    this.tcpServer = net.createServer(this.handleConnection.bind(this));
  }

  private handleConnection(socket: net.Socket): void {
    const clientId = `${socket.remoteAddress}:${socket.remotePort}`;
    logger.info(`Client connected: ${clientId}`);

    socket.on('data', (data) => {
      const request = data.toString().trim();
      logger.debug(`Received data from ${clientId}: ${request.substring(0, 100)}${request.length > 100 ? '...' : ''}`);
      
      // 解析 RESP 协议命令
      const command = parseRESP(request);
      
      // 记录接收到的命令
      if (command.length > 0) {
        logger.info(`Command received from ${clientId}: ${command[0]} ${command.slice(1).join(' ')}`);
      }
      
      // 使用 setImmediate 将命令处理放到下一个事件循环周期，避免阻塞其他连接
      setImmediate(() => {
        const response = this.server.handleCommand(command);
        if (response) {
          logger.debug(`Response to ${clientId}: ${response}`);
          socket.write(formatRESP(response) + '\r\n');
        }
      });
    });

    socket.on('close', () => {
      logger.info(`Client disconnected: ${clientId}`);
    });

    socket.on('error', (err) => {
      logger.error(`Socket error for ${clientId}: ${err.message}`, { error: err });
    });
  }

  public listen(port: number): void {
    this.tcpServer.listen(port, () => {
      logger.info(`Redis server listening on port ${port}`);
    });
  }
}