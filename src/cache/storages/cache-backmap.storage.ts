import { Inject, Injectable, OnModuleDestroy } from '@nestjs/common';
import { CACHE } from 'src/constants';
import { CacheBackmapStorageDriver } from '../interfaces/cache-backmap-storage.driver.interface';

@Injectable()
export class CacheBackmapStorage implements OnModuleDestroy {
  constructor(
    @Inject(CACHE.BACKMAP_STORAGE_DRIVER)
    private driver: CacheBackmapStorageDriver<string>,
  ) {}

  async onModuleDestroy() {
    await this.driver.empty();
  }

  async has(key: string) {
    return this.driver.has(key);
  }

  async set(key: string, entries: string[]) {
    await this.driver.set(key, entries);
  }

  async delete(key: string) {
    await this.driver.delete(key);
  }

  async getEntries(key: string) {
    return this.driver.getEntries(key);
  }

  async pushEntries(key: string, entries: string[]) {
    await this.driver.pushEntries(key, entries);
  }

  async removeEntry(key: string, entry: string) {
    await this.driver.removeEntry(key, entry);
  }
}
