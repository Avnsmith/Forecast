import { ProviderRegistry } from '../registry/ProviderRegistry';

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

export class InfraBootstrap {
  public static init(): void {
    console.log('[InfraBootstrap] Initializing Infrastructure Bootloader...');

    // 1. Wallet Provider Injection
    const walletEnv = process.env.WALLET_PROVIDER || 'mock';
    if (walletEnv === 'circle') {
      ProviderRegistry.register('wallet', new CircleWalletProvider());
    } else if (walletEnv === 'metamask') {
      ProviderRegistry.register('wallet', new MetaMaskWalletProvider());
    } else if (walletEnv === 'mock') {
      ProviderRegistry.register('wallet', new MockWalletProvider());
    } else {
      throw new Error(`[InfraBootstrap] CRITICAL CONFIGURATION FAULT: Invalid WALLET_PROVIDER configuration: '${walletEnv}'`);
    }

    // 2. Payment Provider Injection
    const paymentEnv = process.env.PAYMENT_PROVIDER || 'mock';
    if (paymentEnv === 'circle') {
      ProviderRegistry.register('payment', new CirclePaymentProvider());
    } else if (paymentEnv === 'mock') {
      ProviderRegistry.register('payment', new MockPaymentProvider());
    } else {
      throw new Error(`[InfraBootstrap] CRITICAL CONFIGURATION FAULT: Invalid PAYMENT_PROVIDER configuration: '${paymentEnv}'`);
    }

    // 3. Cache Provider Injection
    const cacheEnv = process.env.CACHE_PROVIDER || 'memory';
    if (cacheEnv === 'redis') {
      ProviderRegistry.register('cache', new RedisCacheProvider());
    } else if (cacheEnv === 'memory') {
      ProviderRegistry.register('cache', new MemoryCacheProvider());
    } else {
      throw new Error(`[InfraBootstrap] CRITICAL CONFIGURATION FAULT: Invalid CACHE_PROVIDER configuration: '${cacheEnv}'`);
    }

    // 4. Market Provider Injection
    const marketEnv = process.env.MARKET_PROVIDER || 'mock';
    if (marketEnv === 'polymarket') {
      ProviderRegistry.register('market', new PolymarketProvider());
    } else if (marketEnv === 'mock') {
      ProviderRegistry.register('market', new MockMarketProvider());
    } else {
      throw new Error(`[InfraBootstrap] CRITICAL CONFIGURATION FAULT: Invalid MARKET_PROVIDER configuration: '${marketEnv}'`);
    }

    // 5. Whale Provider Injection
    const whaleEnv = process.env.WHALE_PROVIDER || 'mock';
    if (whaleEnv === 'onchain') {
      ProviderRegistry.register('whale', new OnChainWhaleProvider());
    } else if (whaleEnv === 'mock') {
      ProviderRegistry.register('whale', new MockWhaleProvider());
    } else {
      throw new Error(`[InfraBootstrap] CRITICAL CONFIGURATION FAULT: Invalid WHALE_PROVIDER configuration: '${whaleEnv}'`);
    }

    console.log('[InfraBootstrap] All active infrastructure components booted successfully.');
    console.log('[InfraBootstrap] Current Snapshot:', JSON.stringify(ProviderRegistry.getSnapshot(), null, 2));
  }
}
