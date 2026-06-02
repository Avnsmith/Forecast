export interface IPaymentProvider {
  executePayment(fromAddress: string, toAddress: string, amount: number): Promise<{ success: boolean; txHash: string }>;
}
