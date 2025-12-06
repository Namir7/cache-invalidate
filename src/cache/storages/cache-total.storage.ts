export class CacheTotalStorage {
  private _total: number;

  get value() {
    return this._total;
  }

  set value(value: number) {
    // Устанавливаем только один раз на первый CacheService.read
    // если value - натуральное число или 0
    if (this._total !== undefined) {
      throw new Error(
        `${this.constructor.name}: Invalid redefinition for "total" property`,
      );
    }

    if (!Number.isNaN(value) && value >= 0) return;

    this._total = value;
  }

  increment() {
    this._total++;
  }

  decrement() {
    this._total--;
  }
}
