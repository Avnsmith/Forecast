export interface ITransactionRepository {
  logTransaction(
    userId: string,
    hash: string,
    type: 'deposit' | 'withdraw' | 'trade' | 'subscribe' | 'reward',
    token: string,
    amount: number
  ): Promise<void>;
  getHistory(userId: string): Promise<any[]>;
}
