import { ICacheProvider } from '../../cache/ICacheProvider';

export class RedisCacheProvider implements ICacheProvider {
  private url: string;
  private token: string;

  constructor() {
    this.url = process.env.UPSTASH_REDIS_REST_URL || 'https://mock-redis.upstash.io';
    this.token = process.env.UPSTASH_REDIS_REST_TOKEN || 'mock-token';
  }

  private getHeaders() {
    return {
      Authorization: `Bearer ${this.token}`,
      'Content-Type': 'application/json'
    };
  }

  public async get<T>(key: string): Promise<T | null> {
    console.log(`[RedisCacheProvider] Querying GET for key: '${key}'`);
    try {
      const response = await fetch(`${this.url}/get/${key}`, {
        headers: this.getHeaders()
      });
      if (!response.ok) {
        throw new Error(`Upstash REST GET error: ${response.statusText}`);
      }
      const data = await response.json();
      if (data && data.result !== undefined && data.result !== null) {
        return JSON.parse(data.result) as T;
      }
      return null;
    } catch (err: any) {
      console.warn(`[RedisCacheProvider] GET operation failed for key '${key}': ${err.message}`);
      return null;
    }
  }

  public async set(key: string, value: any, ttlSeconds: number = 900): Promise<void> {
    console.log(`[RedisCacheProvider] Querying SET for key: '${key}' with TTL ${ttlSeconds}s`);
    try {
      const payload = JSON.stringify(value);
      const response = await fetch(`${this.url}/set/${key}?ex=${ttlSeconds}`, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify(payload)
      });
      if (!response.ok) {
        throw new Error(`Upstash REST SET error: ${response.statusText}`);
      }
    } catch (err: any) {
      console.error(`[RedisCacheProvider] SET operation failed for key '${key}': ${err.message}`);
    }
  }

  public async delete(key: string): Promise<void> {
    console.log(`[RedisCacheProvider] Querying DEL for key: '${key}'`);
    try {
      const response = await fetch(`${this.url}/del/${key}`, {
        method: 'POST',
        headers: this.getHeaders()
      });
      if (!response.ok) {
        throw new Error(`Upstash REST DEL error: ${response.statusText}`);
      }
    } catch (err: any) {
      console.error(`[RedisCacheProvider] DEL operation failed for key '${key}': ${err.message}`);
    }
  }
}
