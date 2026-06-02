import { IPaymentProvider } from './IPaymentProvider';
import { ProviderRegistry } from '../registry/ProviderRegistry';
import { MetricsCollector } from '../runtime/MetricsCollector';

export class PaymentService {
  public static async executePayment(
    fromAddress: string,
    toAddress: string,
    amount: number
  ): Promise<{ success: boolean; txHash: string }> {
    const provider = ProviderRegistry.resolve<IPaymentProvider>('payment');
    const start = Date.now();
    try {
      const res = await provider.executePayment(fromAddress, toAddress, amount);
      MetricsCollector.record('payment', provider.constructor.name, Date.now() - start, res.success);
      return res;
    } catch (err) {
      MetricsCollector.record('payment', provider.constructor.name, Date.now() - start, false);
      throw err;
    }
  }
}
