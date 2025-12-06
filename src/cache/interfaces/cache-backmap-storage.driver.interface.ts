type orPromise<T> = T | Promise<T>;

export interface CacheBackmapStorageDriver<T extends string | number> {
  set(key: string, entries: T[]): orPromise<void>;
  has(key: string): orPromise<boolean>;
  delete(key: string): orPromise<void>;

  getEntries(key: string): orPromise<T[]>;
  pushEntries(key: string, entries: T[]): orPromise<void>;
  removeEntry(key: string, entry: T): orPromise<void>;

  empty(): Promise<void>;
}
