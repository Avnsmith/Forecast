import { NextResponse } from 'next/server';
import { generateMarketAnalysis } from '@/lib/openai';
import { getMarkets } from '@/lib/polymarket';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { prompt } = body;
    if (!prompt) {
      return NextResponse.json({ error: 'Missing prompt query' }, { status: 400 });
    }

    const query = prompt.toLowerCase();
    const markets = await getMarkets();

    // Look for matching market
    const matched = markets.find(m => 
      query.includes("eth") || query.includes("ethereum") ? m.id === "poly-1" :
      query.includes("gpt") || query.includes("openai") ? m.id === "poly-2" :
      query.includes("fed") || query.includes("rate") ? m.id === "poly-3" :
      m.title.toLowerCase().split(' ').some(word => word.length > 3 && query.includes(word))
    ) || markets[0];

    const analysis = await generateMarketAnalysis(
      matched.title,
      matched.probability,
      matched.volume,
      matched.liquidity,
      matched.category
    );

    return NextResponse.json({
      title: matched.title,
      probability: Math.round(matched.probability * 100),
      analysis
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to process chat analysis' }, { status: 500 });
  }
}
