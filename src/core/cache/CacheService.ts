import { ICacheProvider } from './ICacheProvider';
import { ProviderRegistry } from '../registry/ProviderRegistry';
import { MetricsCollector } from '../runtime/MetricsCollector';

export class CacheService {
  public static async get<T>(key: string): Promise<T | null> {
    const provider = ProviderRegistry.resolve<ICacheProvider>('cache');
    const start = Date.now();
    try {
      const res = await provider.get<T>(key);
      MetricsCollector.record('cache', provider.constructor.name, Date.now() - start, true);
      return res;
    } catch (err) {
      MetricsCollector.record('cache', provider.constructor.name, Date.now() - start, false);
      throw err;
    }
  }

  public static async set(key: string, value: any, ttlSeconds?: number): Promise<void> {
    const provider = ProviderRegistry.resolve<ICacheProvider>('cache');
    const start = Date.now();
    try {
      const res = await provider.set(key, value, ttlSeconds);
      MetricsCollector.record('cache', provider.constructor.name, Date.now() - start, true);
      return res;
    } catch (err) {
      MetricsCollector.record('cache', provider.constructor.name, Date.now() - start, false);
      throw err;
    }
  }

  public static async delete(key: string): Promise<void> {
    const provider = ProviderRegistry.resolve<ICacheProvider>('cache');
    const start = Date.now();
    try {
      const res = await provider.delete(key);
      MetricsCollector.record('cache', provider.constructor.name, Date.now() - start, true);
      return res;
    } catch (err) {
      MetricsCollector.record('cache', provider.constructor.name, Date.now() - start, false);
      throw err;
    }
  }
}
