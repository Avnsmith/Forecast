import { IMarketDataProvider } from './IMarketDataProvider';
import { ProviderRegistry } from '../registry/ProviderRegistry';
import { MetricsCollector } from '../runtime/MetricsCollector';
import { Market } from '@/types';

export class MarketService {
  public static async getMarkets(): Promise<Market[]> {
    const provider = ProviderRegistry.resolve<IMarketDataProvider>('market');
    const start = Date.now();
    try {
      const res = await provider.getMarkets();
      MetricsCollector.record('market', provider.constructor.name, Date.now() - start, true);
      return res;
    } catch (err) {
      MetricsCollector.record('market', provider.constructor.name, Date.now() - start, false);
      throw err;
    }
  }

  public static async getMarketById(id: string): Promise<Market | null> {
    const provider = ProviderRegistry.resolve<IMarketDataProvider>('market');
    const start = Date.now();
    try {
      const res = await provider.getMarketById(id);
      MetricsCollector.record('market', provider.constructor.name, Date.now() - start, true);
      return res;
    } catch (err) {
      MetricsCollector.record('market', provider.constructor.name, Date.now() - start, false);
      throw err;
    }
  }

  public static async getPriceHistory(id: string): Promise<Array<{ timestamp: string; price: number }>> {
    const provider = ProviderRegistry.resolve<IMarketDataProvider>('market');
    const start = Date.now();
    try {
      const res = await provider.getPriceHistory(id);
      MetricsCollector.record('market', provider.constructor.name, Date.now() - start, true);
      return res;
    } catch (err) {
      MetricsCollector.record('market', provider.constructor.name, Date.now() - start, false);
      throw err;
    }
  }

  public static async getOrderBook(id: string) {
    const provider = ProviderRegistry.resolve<IMarketDataProvider>('market');
    const start = Date.now();
    try {
      const res = await provider.getOrderBook(id);
      MetricsCollector.record('market', provider.constructor.name, Date.now() - start, true);
      return res;
    } catch (err) {
      MetricsCollector.record('market', provider.constructor.name, Date.now() - start, false);
      throw err;
    }
  }
}
