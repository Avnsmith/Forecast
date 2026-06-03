import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    const book = searchParams.get('book');

    if (id) {
      if (book) {
        // Fetch real orderbook from CLOB
        const res = await fetch(`https://clob.polymarket.com/book?token_id=${id}`);
        if (!res.ok) throw new Error('Orderbook fetch failed');
        const data = await res.json();
        return NextResponse.json({
          bids: (data.bids || []).map((b: any) => ({ price: Number(b.price), size: Number(b.size) })),
          asks: (data.asks || []).map((a: any) => ({ price: Number(a.price), size: Number(a.size) }))
        });
      }
      // Fetch specific market details
      const res = await fetch(`https://clob.polymarket.com/markets/${id}`);
      if (!res.ok) throw new Error('Market detail fetch failed');
      const m = await res.json();
      return NextResponse.json({
        id: m.condition_id || m.id,
        title: m.question,
        probability: Number(m.last_trade_price) || 0.5,
        volume: Number(m.volume) || 0,
        liquidity: Number(m.liquidity) || 0,
        category: m.category || 'General',
        trend: 'up',
        description: m.description || '',
        end_date: m.end_date || ''
      });
    }

    // Fetch active markets list
    const res = await fetch('https://clob.polymarket.com/sampling-simplified-markets');
    if (!res.ok) throw new Error('Simplified markets fetch failed');
    const data = await res.json();

    // Map CLOB schema to ForecastOS Market schema
    const mapped = Array.isArray(data) 
      ? data.slice(0, 10).map((m: any) => ({
          id: m.condition_id || m.id,
          title: m.question,
          probability: Number(m.last_trade_price) || 0.5,
          volume: Number(m.volume) || 0,
          liquidity: Number(m.liquidity) || 0,
          category: m.category || 'General',
          trend: 'up',
          description: m.description || '',
          end_date: m.end_date || ''
        }))
      : [];

    return NextResponse.json(mapped);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
