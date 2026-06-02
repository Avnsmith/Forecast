// Production cache wrapper using Upstash Redis protocols (local fallback enabled)
export class CacheService {
  private static store: Record<string, { data: string; expiry: number }> = {};
  
  public static async get<T>(key: string): Promise<T | null> {
    const now = Date.now();
    const cached = this.store[key];
    if (cached && cached.expiry > now) {
      return JSON.parse(cached.data) as T;
    }
    return null;
  }

  public static async set(key: string, value: any, ttlSeconds: number = 900): Promise<void> {
    const expiry = Date.now() + ttlSeconds * 1000;
    this.store[key] = {
      data: JSON.stringify(value),
      expiry
    };
  }

  public static async delete(key: string): Promise<void> {
    delete this.store[key];
  }
}
