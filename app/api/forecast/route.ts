import { NextResponse } from 'next/server';
import { generateMarketAnalysis } from '@/lib/openai';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { title, probability, volume, liquidity, category } = body;
    
    if (!title || probability === undefined || volume === undefined || liquidity === undefined || !category) {
      return NextResponse.json({ error: 'Missing parameters' }, { status: 400 });
    }

    const report = await generateMarketAnalysis(title, Number(probability), Number(volume), Number(liquidity), category);
    return NextResponse.json(report);
  } catch (error) {
    console.error("Forecast API execution error:", error);
    return NextResponse.json({ error: 'Failed to synthesize forecasting report' }, { status: 500 });
  }
}
