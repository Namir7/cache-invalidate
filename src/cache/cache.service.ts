import { Injectable, NotImplementedException } from '@nestjs/common';
import { CacheBackmapStorage } from './storages/cache-backmap.storage';
import { CacheStorage } from './storages/cache.storage';
import { CacheMeta } from './types/cache-meta.type';
import { CacheTotalStorage } from './storages/cache-total.storage';

@Injectable()
export class CacheService<T> {
  private total = new CacheTotalStorage();

  constructor(
    private storage: CacheStorage<T>,
    private backmapStorage: CacheBackmapStorage,
  ) {}

  async get(key: string) {
    return this.storage.get(key);
  }

  create() {
    throw new NotImplementedException();
  }

  async read(key: string, data: T, meta: (data: T) => CacheMeta) {
    await this.storage.set(key, data);
    const { backmapIds, total } = meta(data);

    for (const id of backmapIds) {
      const isDefined = await this.backmapStorage.has(id);

      if (isDefined) {
        await this.backmapStorage.pushEntries(id, [key]);
      } else {
        await this.backmapStorage.set(id, [key]);
      }
    }

    this.total.value = total;
  }

  update() {
    throw new NotImplementedException();
  }

  delete() {
    throw new NotImplementedException();
  }
}
