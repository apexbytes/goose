export interface SystemHealth {
  status: 'healthy' | 'degraded' | 'error';
  uptime: number;
  timestamp: string;
  database: {
    status: string;
    latency: string;
  };
  memory: {
    rss: number;
    heapTotal: number;
    heapUsed: number;
    external: number;
    arrayBuffers: number;
  };
  node_env: string;
}

export interface SystemLog {
  id: string;
  level: 'info' | 'warn' | 'error' | 'debug';
  message: string;
  meta: any;
  timestamp: string;
}

export interface SystemLogsResponse {
  logs: SystemLog[];
  total: number;
}
