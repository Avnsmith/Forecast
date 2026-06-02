import { IWhaleDataProvider, WhaleAlertInfo } from './IWhaleDataProvider';
import { ProviderRegistry } from '../registry/ProviderRegistry';
import { MetricsCollector } from '../runtime/MetricsCollector';

export class WhaleRadarService {
  public static async detectWhales(marketId: string): Promise<WhaleAlertInfo[]> {
    const provider = ProviderRegistry.resolve<IWhaleDataProvider>('whale');
    const start = Date.now();
    try {
      const res = await provider.detectWhales(marketId);
      MetricsCollector.record('whale', provider.constructor.name, Date.now() - start, true);
      return res;
    } catch (err) {
      MetricsCollector.record('whale', provider.constructor.name, Date.now() - start, false);
      throw err;
    }
  }
}
