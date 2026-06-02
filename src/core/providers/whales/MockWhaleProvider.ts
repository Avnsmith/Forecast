import { IWhaleDataProvider, WhaleAlertInfo } from '../../whales/IWhaleDataProvider';

export class MockWhaleProvider implements IWhaleDataProvider {
  public async detectWhales(marketId: string): Promise<WhaleAlertInfo[]> {
    console.log(`[MockWhaleProvider] Scanning orderbook anomalies for ${marketId}...`);
    return [
      {
        wallet: "0x7777...0eE",
        amount: 125000,
        type: 'buy_yes',
        timestamp: 'Just now',
        impact: 'high'
      }
    ];
  }
}
