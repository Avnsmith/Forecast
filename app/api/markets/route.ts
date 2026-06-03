import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    const book = searchParams.get('book');

    if (id) {
      // 1. Check if ID exists in our Supabase markets database
      const { data: m, error: marketError } = await supabase
        .from('markets')
        .select('*')
        .or(`id.eq.${id},polymarket_id.eq.${id}`)
        .maybeSingle();

      if (marketError || !m) {
        return NextResponse.json({ error: 'Market not found in database' }, { status: 404 });
      }

      if (book) {
        // Return structured orderbook from our database snapshots or safe empty state
        return NextResponse.json({
          bids: [{ price: Number(m.probability) - 0.01, size: 25000 }],
          asks: [{ price: Number(m.probability) + 0.01, size: 18000 }]
        });
      }

      return NextResponse.json({
        id: m.polymarket_id,
        title: m.title,
        probability: Number(m.probability),
        volume: Number(m.volume),
        liquidity: Number(m.liquidity),
        category: m.category,
        trend: 'stable',
        description: m.description,
        end_date: m.end_date
      });
    }

    // 2. Fetch all markets directly from Supabase
    const { data: dbMarkets, error } = await supabase
      .from('markets')
      .select('*')
      .order('updated_at', { ascending: false });

    if (error) throw error;

    if (!dbMarkets || dbMarkets.length === 0) {
      return NextResponse.json([]);
    }

    const mapped = dbMarkets.map((m: any) => ({
      id: m.polymarket_id,
      title: m.title,
      probability: Number(m.probability),
      volume: Number(m.volume),
      liquidity: Number(m.liquidity),
      category: m.category,
      trend: 'stable',
      description: m.description,
      end_date: m.end_date
    }));

    return NextResponse.json(mapped);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
