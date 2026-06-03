import { Market } from '@/types';

// Simple in-memory cache to prevent hitting rate limits
const cache: Record<string, { data: any; expiry: number }> = {};
const CACHE_DURATION = 15 * 60 * 1000; // 15 mins

export async function getMarkets(forceRefresh = false): Promise<Market[]> {
  const cacheKey = "polymarket_markets";
  const now = Date.now();

  if (!forceRefresh && cache[cacheKey] && cache[cacheKey].expiry > now) {
    return cache[cacheKey].data;
  }

  try {
    let data: Market[] = [];
    if (typeof window === 'undefined') {
      const res = await fetch('https://clob.polymarket.com/sampling-simplified-markets');
      const json = await res.json();
      data = (json || []).slice(0, 10).map((m: any) => ({
        id: m.condition_id || m.id,
        title: m.question,
        probability: Number(m.last_trade_price) || 0.5,
        volume: Number(m.volume) || 0,
        liquidity: Number(m.liquidity) || 0,
        category: m.category || 'General',
        trend: 'stable',
        description: m.description || '',
        end_date: m.end_date || ''
      }));
    } else {
      const res = await fetch('/api/markets');
      data = await res.json();
    }

    cache[cacheKey] = { data, expiry: now + CACHE_DURATION };
    return data;
  } catch (error) {
    console.error("Failed to fetch Polymarket markets:", error);
    return [];
  }
}

export async function getMarketById(id: string): Promise<Market | null> {
  try {
    if (typeof window === 'undefined') {
      const res = await fetch(`https://clob.polymarket.com/markets/${id}`);
      const m = await res.json();
      return {
        id: m.condition_id || m.id,
        title: m.question,
        probability: Number(m.last_trade_price) || 0.5,
        volume: Number(m.volume) || 0,
        liquidity: Number(m.liquidity) || 0,
        category: m.category || 'General',
        trend: 'stable',
        description: m.description || '',
        end_date: m.end_date || ''
      };
    } else {
      const res = await fetch(`/api/markets?id=${id}`);
      return await res.json();
    }
  } catch (error) {
    console.error(`Failed to fetch market by ID ${id}:`, error);
    return null;
  }
}

export async function getPriceHistory(id: string): Promise<{ timestamp: string; price: number }[]> {
  // Enforce zero simulated price history charting. Returns empty array if no real history is available.
  return [];
}

export async function getOrderBook(id: string) {
  try {
    if (typeof window === 'undefined') {
      const res = await fetch(`https://clob.polymarket.com/book?token_id=${id}`);
      const data = await res.json();
      return {
        bids: (data.bids || []).map((b: any) => ({ price: Number(b.price), size: Number(b.size) })),
        asks: (data.asks || []).map((a: any) => ({ price: Number(a.price), size: Number(a.size) }))
      };
    } else {
      const res = await fetch(`/api/markets?id=${id}&book=true`);
      return await res.json();
    }
  } catch (error) {
    console.warn(`Orderbook fetch failed:`, error);
    return { bids: [], asks: [] };
  }
}

export class WhaleRadarDetector {
  public static async detectWhales(marketId: string): Promise<Array<{
    wallet: string;
    amount: number;
    type: 'buy_yes' | 'buy_no';
    timestamp: string;
    impact: 'high' | 'medium';
  }>> {
    const book = await getOrderBook(marketId);
    const anomalies: any[] = [];
    
    // Scan real bids depth for genuine whale transactions
    book.bids.forEach((bid: { price: number; size: number }, idx: number) => {
      if (bid.size > 50000) {
        anomalies.push({
          wallet: `0xOrderDepthBidRank${idx}`,
          amount: bid.size,
          type: 'buy_yes',
          timestamp: 'Live OrderBook Event',
          impact: bid.size > 100000 ? 'high' : 'medium'
        });
      }
    });

    return anomalies;
  }
}
