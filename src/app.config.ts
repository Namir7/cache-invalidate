export interface AppConfig {
  http: {
    host: string;
    port: number;
  };
  postgres: {
    host: string;
    port: number;
    user: string;
    password: string;
    database: string;
  };
  redis: {
    host: string;
    port: number;
  };
  cache: {
    prefix: string;
    expirationInSeconds: number;
  };
}

export const appConfig = (): AppConfig => {
  const http = {
    host: process.env.HOST || '127.0.0.1',
    port: parseInt(process.env.PORT!) || 3000,
  };

  const postgres = {
    host: process.env.POSTGRES_HOST || '127.0.0.1',
    port: parseInt(process.env.POSTGRES_PORT!) || 5432,
    user: process.env.POSTGRES_USER || 'blog',
    password: process.env.POSTGRES_PASSWORD || 'blog1234',
    database: process.env.POSTGRES_DATABASE || 'blog',
  };

  const redis = {
    host: process.env.REDIS_HOST || '127.0.0.1',
    port: parseInt(process.env.REDIS_PORT!) || 6379,
  };

  const cache = {
    prefix: 'blog_app_cached_',
    expirationInSeconds: 5 * 60,
  };

  return { http, postgres, redis, cache };
};
