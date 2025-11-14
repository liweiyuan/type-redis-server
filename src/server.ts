import { NetworkManager } from './network';
import { config } from './config';
import gracefulShutdown from './gracefulShutdown';

const networkManager = new NetworkManager();
networkManager.listen(config.server.port);

// 初始化优雅关闭
gracefulShutdown.initialize(networkManager);