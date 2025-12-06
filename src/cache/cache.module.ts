import { Module } from '@nestjs/common';
import { CACHE } from 'src/constants';
import { RedisCacheDriver } from './drivers/redis.cache.driver';
import { CacheStorage } from './storages/cache.storage';
import { RedisCacheBackmapDriver } from './drivers/redis.cache-backmap.driver';
import { CacheService } from './cache.service';
import { CacheBackmapStorage } from './storages/cache-backmap.storage';

@Module({
  providers: [
    CacheStorage,
    {
      provide: CACHE.STORAGE_DRIVER,
      useClass: RedisCacheDriver,
    },
    {
      provide: CACHE.BACKMAP_STORAGE_DRIVER,
      useClass: RedisCacheBackmapDriver,
    },
    CacheStorage,
    CacheBackmapStorage,
    CacheService,
  ],
  exports: [CacheService],
})
export class CacheModule {}
