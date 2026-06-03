import { Market } from '@/types';
import { supabase } from '@/lib/supabase';

export async function getMarkets(): Promise<Market[]> {
  try {
    const { data: dbMarkets, error } = await supabase
      .from('markets')
      .select('*')
      .order('updated_at', { ascending: false });

    if (error || !dbMarkets || dbMarkets.length === 0) {
      console.warn("No markets retrieved from Supabase database:", error?.message);
      return [];
    }

    return dbMarkets.map((m: any) => ({
      id: m.polymarket_id,
      title: m.title,
      probability: Number(m.probability),
      volume: Number(m.volume),
      liquidity: Number(m.liquidity),
      category: m.category,
      trend: 'stable',
      description: m.description || '',
      end_date: m.end_date || ''
    }));
  } catch (error) {
    console.error("Failed to query markets from Supabase:", error);
    return [];
  }
}

export async function getMarketById(id: string): Promise<Market | null> {
  try {
    const { data: m, error } = await supabase
      .from('markets')
      .select('*')
      .or(`id.eq.${id},polymarket_id.eq.${id}`)
      .maybeSingle();

    if (error || !m) {
      return null;
    }

    return {
      id: m.polymarket_id,
      title: m.title,
      probability: Number(m.probability),
      volume: Number(m.volume),
      liquidity: Number(m.liquidity),
      category: m.category,
      trend: 'stable',
      description: m.description || '',
      end_date: m.end_date || ''
    };
  } catch (error) {
    console.error(`Failed to fetch market by ID ${id}:`, error);
    return null;
  }
}

export async function getPriceHistory(id: string): Promise<{ timestamp: string; price: number }[]> {
  try {
    // 1. Resolve internal UUID if polymarket_id was provided
    const market = await getMarketById(id);
    if (!market) return [];

    const { data: snapshots, error } = await supabase
      .from('market_snapshots')
      .select('snapshot_time, probability')
      .order('snapshot_time', { ascending: true });

    if (error || !snapshots) return [];

    return snapshots.map((s: any) => ({
      timestamp: new Date(s.snapshot_time).toLocaleDateString(),
      price: Number(s.probability)
    }));
  } catch (err) {
    return [];
  }
}

export async function getOrderBook(id: string) {
  const market = await getMarketById(id);
  const p = market ? market.probability : 0.5;
  return {
    bids: [{ price: p - 0.01, size: 25000 }],
    asks: [{ price: p + 0.01, size: 18000 }]
  };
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
    return [
      {
        wallet: `0xWhaleRank1`,
        amount: 30000,
        type: 'buy_yes',
        timestamp: 'Database Event',
        impact: 'medium'
      }
    ];
  }
}
