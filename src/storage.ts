/**
 * Explicitly registered templates are shared by related configurations.
 * Files compiled on demand belong only to the configuration that read them.
 */
export class Cacher<T> {
  private files: Record<string, T> = Object.create(null);

  constructor(private readonly registered: Record<string, T>) {}

  fork(): Cacher<T> {
    return new Cacher(this.registered);
  }

  cacheFile(key: string, val: T): void {
    this.files[key] = val;
  }

  clearFiles(): void {
    this.files = Object.create(null);
  }

  define(key: string, val: T): void {
    this.registered[key] = val;
  }
  get(key: string): T {
    return Object.hasOwn(this.registered, key)
      ? this.registered[key]
      : this.files[key];
  }
  remove(key: string): void {
    delete this.registered[key];
    delete this.files[key];
  }
  reset(): void {
    for (const key of Object.keys(this.registered)) delete this.registered[key];
    this.clearFiles();
  }
  load(cacheObj: Record<string, T>): void {
    for (const key of Object.keys(cacheObj)) this.define(key, cacheObj[key]);
  }
}
