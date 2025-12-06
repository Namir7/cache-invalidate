import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Redis from 'ioredis';
import { CacheStorageDriver } from '../interfaces/cache-storage-driver.interface';

@Injectable()
export class RedisCacheDriver<T> implements CacheStorageDriver<T> {
  private instance: Redis;
  private prefix: string;
  // private expiration: number;

  constructor(private config: ConfigService) {
    this.instance = new Redis({
      host: config.getOrThrow<string>('redis.host'),
      port: config.getOrThrow<number>('redis.port'),
    });
    this.prefix = config.getOrThrow<string>('cache.prefix');
    // this.expiration = config.getOrThrow<number>('cache.expirationInSeconds');
  }

  async get(key: string) {
    const source = this.source(key);

    const value = await this.instance.get(source);
    const entry: T = JSON.parse(value as string);

    return entry;
  }

  async set(key: string, entry: T) {
    const source = this.source(key);

    await this.instance.set(
      source,
      JSON.stringify(entry),
      // 'EX',
      // this.expiration,
    );
  }

  async clear(key: string) {
    const source = this.source(key);

    await this.instance.del(source);
  }

  async empty() {
    const pattern = `${this.prefix}*`;

    await this.instance.del(pattern);
  }

  private source(key: string): string {
    return this.prefix + key;
  }
}
