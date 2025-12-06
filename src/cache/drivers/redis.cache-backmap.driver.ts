import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Redis from 'ioredis';
import { CacheBackmapStorageDriver } from '../interfaces/cache-backmap-storage.driver.interface';

@Injectable()
export class RedisCacheBackmapDriver
  implements CacheBackmapStorageDriver<string>
{
  private instance: Redis;
  private prefix: string;

  constructor(private config: ConfigService) {
    this.instance = new Redis({
      host: config.getOrThrow<string>('redis.host'),
      port: config.getOrThrow<number>('redis.port'),
    });
    this.prefix = config.getOrThrow<string>('cache.prefix');
  }

  async set(key: string, entries: string[]) {
    const source = this.source(key);
    await this.instance.sadd(source, entries);
  }

  async has(key: string) {
    const source = this.source(key);
    const entries = await this.instance.smembers(source);

    return entries.length > 0;
  }

  async delete(key: string) {
    const source = this.source(key);
    await this.instance.del(source);
  }

  async getEntries(key: string) {
    const source = this.source(key);
    return this.instance.smembers(source);
  }

  async pushEntries(key: string, entries: string[]) {
    const source = this.source(key);
    await this.instance.sadd(source, entries);
  }

  async removeEntry(key: string, entry: string) {
    const source = this.source(key);
    await this.instance.srem(source, entry);
  }

  async empty() {
    const pattern = `${this.prefix}*`;

    await this.instance.del(pattern);
  }

  private source(key: string): string {
    return this.prefix + key;
  }
}
