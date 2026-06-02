import { IMarketDataProvider } from '../../markets/IMarketDataProvider';
import { Market } from '@/types';

const MOCK_MARKETS: Market[] = [
  {
    id: "poly-1",
    title: "Will ETH hit $5,000 in 2026?",
    probability: 0.68,
    volume: 14200500,
    liquidity: 3200100,
    category: "Crypto",
    trend: "up",
    description: "Resolves to YES if Ethereum reaches $5,000.00 or more at any point during 2026 UTC.",
    end_date: "2026-12-31"
  },
  {
    id: "poly-2",
    title: "Will OpenAI announce GPT-5 before Q4 2026?",
    probability: 0.74,
    volume: 8905200,
    liquidity: 1890000,
    category: "Tech",
    trend: "up",
    description: "Resolves to YES if OpenAI officially announces GPT-5 on or before September 30, 2026.",
    end_date: "2026-09-30"
  }
];

export class MockMarketProvider implements IMarketDataProvider {
  public async getMarkets(): Promise<Market[]> {
    return MOCK_MARKETS;
  }

  public async getMarketById(id: string): Promise<Market | null> {
    return MOCK_MARKETS.find(m => m.id === id) || null;
  }

  public async getPriceHistory(id: string): Promise<Array<{ timestamp: string; price: number }>> {
    const market = await this.getMarketById(id);
    if (!market) return [];
    return [
      { timestamp: "May 1", price: market.probability - 0.05 },
      { timestamp: "May 15", price: market.probability }
    ];
  }

  public async getOrderBook(id: string) {
    const market = await this.getMarketById(id);
    const p = market ? market.probability : 0.5;
    return {
      bids: [{ price: p - 0.01, size: 55000 }],
      asks: [{ price: p + 0.01, size: 35000 }]
    };
  }
}
