import { Inject, Injectable, OnModuleDestroy } from '@nestjs/common';
import { CACHE } from 'src/constants';
import { CacheStorageDriver } from '../interfaces/cache-storage-driver.interface';

@Injectable()
export class CacheStorage<T> implements OnModuleDestroy {
  constructor(
    @Inject(CACHE.STORAGE_DRIVER) private driver: CacheStorageDriver<T>,
  ) {}

  async onModuleDestroy() {
    await this.driver.empty();
  }

  async get(key: string) {
    return this.driver.get(key);
  }

  async set(key: string, value: T) {
    await this.driver.set(key, value);
  }

  async clear(key: string) {
    await this.driver.clear(key);
  }
}
