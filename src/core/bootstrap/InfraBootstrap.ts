import { ProviderRegistry } from '../registry/ProviderRegistry';

import { CircleWalletProvider } from '../providers/wallet/CircleWalletProvider';
import { MetaMaskWalletProvider } from '../providers/wallet/MetaMaskWalletProvider';

import { CirclePaymentProvider } from '../providers/payments/CirclePaymentProvider';

import { PolymarketProvider } from '../providers/markets/PolymarketProvider';

import { OnChainWhaleProvider } from '../providers/whales/OnChainWhaleProvider';

import { MemoryCacheProvider } from '../providers/cache/MemoryCacheProvider';
import { RedisCacheProvider } from '../providers/cache/RedisCacheProvider';

export class InfraBootstrap {
  public static init(): void {
    console.log('[InfraBootstrap] Initializing Infrastructure Bootloader...');

    // 1. Wallet Provider Injection
    const walletEnv = process.env.WALLET_PROVIDER || 'metamask';
    if (walletEnv === 'circle') {
      ProviderRegistry.register('wallet', new CircleWalletProvider());
    } else if (walletEnv === 'metamask') {
      ProviderRegistry.register('wallet', new MetaMaskWalletProvider());
    } else {
      throw new Error(`[InfraBootstrap] CRITICAL CONFIGURATION FAULT: Invalid WALLET_PROVIDER configuration: '${walletEnv}'`);
    }

    // 2. Payment Provider Injection
    const paymentEnv = process.env.PAYMENT_PROVIDER || 'circle';
    if (paymentEnv === 'circle') {
      ProviderRegistry.register('payment', new CirclePaymentProvider());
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
    const marketEnv = process.env.MARKET_PROVIDER || 'polymarket';
    if (marketEnv === 'polymarket') {
      ProviderRegistry.register('market', new PolymarketProvider());
    } else {
      throw new Error(`[InfraBootstrap] CRITICAL CONFIGURATION FAULT: Invalid MARKET_PROVIDER configuration: '${marketEnv}'`);
    }

    // 5. Whale Provider Injection
    const whaleEnv = process.env.WHALE_PROVIDER || 'onchain';
    if (whaleEnv === 'onchain') {
      ProviderRegistry.register('whale', new OnChainWhaleProvider());
    } else {
      throw new Error(`[InfraBootstrap] CRITICAL CONFIGURATION FAULT: Invalid WHALE_PROVIDER configuration: '${whaleEnv}'`);
    }

    console.log('[InfraBootstrap] All active infrastructure components booted successfully.');
    console.log('[InfraBootstrap] Current Snapshot:', JSON.stringify(ProviderRegistry.getSnapshot(), null, 2));
  }
}
