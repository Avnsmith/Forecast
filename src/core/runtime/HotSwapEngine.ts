import { ProviderRegistry } from '../registry/ProviderRegistry';
import { MetricsDashboard } from './metrics/MetricsDashboard';

import { CircleWalletProvider } from '../providers/wallet/CircleWalletProvider';
import { MetaMaskWalletProvider } from '../providers/wallet/MetaMaskWalletProvider';

import { CirclePaymentProvider } from '../providers/payments/CirclePaymentProvider';

import { PolymarketProvider } from '../providers/markets/PolymarketProvider';

import { OnChainWhaleProvider } from '../providers/whales/OnChainWhaleProvider';

import { MemoryCacheProvider } from '../providers/cache/MemoryCacheProvider';
import { RedisCacheProvider } from '../providers/cache/RedisCacheProvider';

export class HotSwapEngine {
  public static switchWalletProvider(target: 'circle' | 'metamask'): void {
    const prev = ProviderRegistry.getActive('wallet');
    let impl;
    if (target === 'circle') {
      impl = new CircleWalletProvider();
    } else {
      impl = new MetaMaskWalletProvider();
    }
    ProviderRegistry.register('wallet', impl);
    console.log(`[InfraSwitch] wallet: ${prev} → ${impl.constructor.name}`);
    console.log("[DASHBOARD SNAPSHOT]", MetricsDashboard.getSnapshot());
  }

  public static switchPaymentProvider(target: 'circle'): void {
    const prev = ProviderRegistry.getActive('payment');
    const impl = new CirclePaymentProvider();
    ProviderRegistry.register('payment', impl);
    console.log(`[InfraSwitch] payment: ${prev} → ${impl.constructor.name}`);
    console.log("[DASHBOARD SNAPSHOT]", MetricsDashboard.getSnapshot());
  }

  public static switchMarketProvider(target: 'polymarket'): void {
    const prev = ProviderRegistry.getActive('market');
    const impl = new PolymarketProvider();
    ProviderRegistry.register('market', impl);
    console.log(`[InfraSwitch] market: ${prev} → ${impl.constructor.name}`);
    console.log("[DASHBOARD SNAPSHOT]", MetricsDashboard.getSnapshot());
  }

  public static switchCacheProvider(target: 'memory' | 'redis'): void {
    const prev = ProviderRegistry.getActive('cache');
    const impl = target === 'redis' ? new RedisCacheProvider() : new MemoryCacheProvider();
    ProviderRegistry.register('cache', impl);
    console.log(`[InfraSwitch] cache: ${prev} → ${impl.constructor.name}`);
    console.log("[DASHBOARD SNAPSHOT]", MetricsDashboard.getSnapshot());
  }

  public static switchWhaleProvider(target: 'onchain'): void {
    const prev = ProviderRegistry.getActive('whale');
    const impl = new OnChainWhaleProvider();
    ProviderRegistry.register('whale', impl);
    console.log(`[InfraSwitch] whale: ${prev} → ${impl.constructor.name}`);
    console.log("[DASHBOARD SNAPSHOT]", MetricsDashboard.getSnapshot());
  }
}
