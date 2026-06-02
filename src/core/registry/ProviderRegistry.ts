export type ProviderType = 'wallet' | 'payment' | 'cache' | 'market' | 'whale';

export class ProviderRegistry {
  private static registry: Map<ProviderType, any> = new Map();

  public static register(type: ProviderType, implementation: any): void {
    console.log(`[ProviderRegistry] Registering provider for domain: ${type} -> ${implementation.constructor.name}`);
    this.registry.set(type, implementation);
  }

  public static resolve<T>(type: ProviderType): T {
    const provider = this.registry.get(type);
    if (!provider) {
      throw new Error(`[ProviderRegistry] CRITICAL: No active provider registered for domain: '${type}'`);
    }
    return provider as T;
  }

  public static getActive(type: ProviderType): string {
    const provider = this.registry.get(type);
    return provider ? provider.constructor.name : 'none';
  }

  public static getSnapshot(): Record<ProviderType, string> {
    return {
      wallet: this.getActive('wallet'),
      payment: this.getActive('payment'),
      cache: this.getActive('cache'),
      market: this.getActive('market'),
      whale: this.getActive('whale')
    };
  }
}
