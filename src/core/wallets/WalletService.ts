import { IWalletProvider, WalletSessionInfo } from './IWalletProvider';
import { ProviderRegistry } from '../registry/ProviderRegistry';
import { MetricsCollector } from '../runtime/MetricsCollector';

export class WalletService {
  public static async createWallet(): Promise<WalletSessionInfo> {
    const provider = ProviderRegistry.resolve<IWalletProvider>('wallet');
    const start = Date.now();
    try {
      const res = await provider.createWallet();
      MetricsCollector.record('wallet', provider.constructor.name, Date.now() - start, true);
      return res;
    } catch (err) {
      MetricsCollector.record('wallet', provider.constructor.name, Date.now() - start, false);
      throw err;
    }
  }

  public static async verifySession(address: string): Promise<boolean> {
    const provider = ProviderRegistry.resolve<IWalletProvider>('wallet');
    const start = Date.now();
    try {
      const res = await provider.verifySession(address);
      MetricsCollector.record('wallet', provider.constructor.name, Date.now() - start, true);
      return res;
    } catch (err) {
      MetricsCollector.record('wallet', provider.constructor.name, Date.now() - start, false);
      throw err;
    }
  }
}
