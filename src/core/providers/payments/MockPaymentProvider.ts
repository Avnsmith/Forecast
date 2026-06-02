import { IPaymentProvider } from '../../payments/IPaymentProvider';

export class MockPaymentProvider implements IPaymentProvider {
  public async executePayment(
    fromAddress: string,
    toAddress: string,
    amount: number
  ): Promise<{ success: boolean; txHash: string }> {
    console.log(`[MockPaymentProvider] Emulating $${amount} USDC transfer from ${fromAddress} to ${toAddress}...`);
    const mockHash = "0x" + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
    return {
      success: true,
      txHash: mockHash
    };
  }
}
