type orPromise<T> = T | Promise<T>;

export interface CacheStorageDriver<T> {
  get(key: string): orPromise<T | null>;
  set(key: string, entry: T): orPromise<void>;
  clear(key: string): orPromise<void>;
  empty(): Promise<void>;
}
