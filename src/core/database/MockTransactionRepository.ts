import { ITransactionRepository } from './ITransactionRepository';

export class MockTransactionRepository implements ITransactionRepository {
  private history: any[] = [
    { id: '1', type: 'deposit', amount: 1000, token: 'USDC', hash: '0x43a8b...1f', timestamp: '2026-06-01' },
    { id: '2', type: 'trade', amount: 250, token: 'USDC', hash: '0x8e2b1...3b', timestamp: '2026-06-02' }
  ];

  public async logTransaction(
    userId: string,
    hash: string,
    type: 'deposit' | 'withdraw' | 'trade' | 'subscribe' | 'reward',
    token: string,
    amount: number
  ): Promise<void> {
    this.history.unshift({
      id: `tx-${Date.now()}`,
      type,
      amount,
      token,
      hash,
      timestamp: new Date().toISOString().split('T')[0]
    });
  }

  public async getHistory(userId: string): Promise<any[]> {
    return this.history;
  }
}
