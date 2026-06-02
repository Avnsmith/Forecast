import { NextResponse } from 'next/server';
import { getMarkets } from '@/lib/polymarket';

export async function GET() {
  try {
    const markets = await getMarkets();
    return NextResponse.json(markets);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to retrieve prediction markets' }, { status: 500 });
  }
}
