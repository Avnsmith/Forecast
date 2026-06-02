export interface WhaleAlertInfo {
  wallet: string;
  amount: number;
  type: 'buy_yes' | 'buy_no';
  timestamp: string;
  impact: 'high' | 'medium';
}

export interface IWhaleDataProvider {
  detectWhales(marketId: string): Promise<WhaleAlertInfo[]>;
}
