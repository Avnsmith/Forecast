import { ICacheProvider } from '../../cache/ICacheProvider';

export class MemoryCacheProvider implements ICacheProvider {
  private store: Record<string, { data: string; expiry: number }> = {};

  public async get<T>(key: string): Promise<T | null> {
    const now = Date.now();
    const cached = this.store[key];
    if (cached && cached.expiry > now) {
      return JSON.parse(cached.data) as T;
    }
    return null;
  }

  public async set(key: string, value: any, ttlSeconds: number = 900): Promise<void> {
    const expiry = Date.now() + ttlSeconds * 1000;
    this.store[key] = {
      data: JSON.stringify(value),
      expiry
    };
  }

  public async delete(key: string): Promise<void> {
    delete this.store[key];
  }
}
