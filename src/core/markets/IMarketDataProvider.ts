import { Market } from '@/types';

export interface IMarketDataProvider {
  getMarkets(): Promise<Market[]>;
  getMarketById(id: string): Promise<Market | null>;
  getPriceHistory(id: string): Promise<Array<{ timestamp: string; price: number }>>;
  getOrderBook(id: string): Promise<{ bids: Array<{ price: number; size: number }>; asks: Array<{ price: number; size: number }> }>;
}
