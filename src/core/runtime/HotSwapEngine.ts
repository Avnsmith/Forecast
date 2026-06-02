import { ProviderRegistry } from '../registry/ProviderRegistry';
import { MetricsDashboard } from './metrics/MetricsDashboard';

import { MockWalletProvider } from '../providers/wallet/MockWalletProvider';
import { CircleWalletProvider } from '../providers/wallet/CircleWalletProvider';
import { MetaMaskWalletProvider } from '../providers/wallet/MetaMaskWalletProvider';

import { MockPaymentProvider } from '../providers/payments/MockPaymentProvider';
import { CirclePaymentProvider } from '../providers/payments/CirclePaymentProvider';

import { MockMarketProvider } from '../providers/markets/MockMarketProvider';
import { PolymarketProvider } from '../providers/markets/PolymarketProvider';

import { MockWhaleProvider } from '../providers/whales/MockWhaleProvider';
import { OnChainWhaleProvider } from '../providers/whales/OnChainWhaleProvider';

import { MemoryCacheProvider } from '../providers/cache/MemoryCacheProvider';
import { RedisCacheProvider } from '../providers/cache/RedisCacheProvider';

export class HotSwapEngine {
  public static switchWalletProvider(target: 'mock' | 'circle' | 'metamask'): void {
    const prev = ProviderRegistry.getActive('wallet');
    let impl;
    if (target === 'circle') {
      impl = new CircleWalletProvider();
    } else if (target === 'metamask') {
      impl = new MetaMaskWalletProvider();
    } else {
      impl = new MockWalletProvider();
    }
    ProviderRegistry.register('wallet', impl);
    console.log(`[InfraSwitch] wallet: ${prev} → ${impl.constructor.name}`);
    console.log("[DASHBOARD SNAPSHOT]", MetricsDashboard.getSnapshot());
  }

  public static switchPaymentProvider(target: 'mock' | 'circle'): void {
    const prev = ProviderRegistry.getActive('payment');
    const impl = target === 'circle' ? new CirclePaymentProvider() : new MockPaymentProvider();
    ProviderRegistry.register('payment', impl);
    console.log(`[InfraSwitch] payment: ${prev} → ${impl.constructor.name}`);
    console.log("[DASHBOARD SNAPSHOT]", MetricsDashboard.getSnapshot());
  }

  public static switchMarketProvider(target: 'mock' | 'polymarket'): void {
    const prev = ProviderRegistry.getActive('market');
    const impl = target === 'polymarket' ? new PolymarketProvider() : new MockMarketProvider();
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

  public static switchWhaleProvider(target: 'mock' | 'onchain'): void {
    const prev = ProviderRegistry.getActive('whale');
    const impl = target === 'onchain' ? new OnChainWhaleProvider() : new MockWhaleProvider();
    ProviderRegistry.register('whale', impl);
    console.log(`[InfraSwitch] whale: ${prev} → ${impl.constructor.name}`);
    console.log("[DASHBOARD SNAPSHOT]", MetricsDashboard.getSnapshot());
  }
}
