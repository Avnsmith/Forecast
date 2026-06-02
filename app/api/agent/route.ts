import { NextResponse } from 'next/server';
import { ForecastAgent } from '@/lib/circle';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { action, agentId, walletAddress, price } = body;

    const agent = new ForecastAgent('AI Macro Forecaster', 'Macro');

    if (action === 'subscribe') {
      const res = await agent.handleSubscription(walletAddress || '0xDefaultAddress', price || 20);
      return NextResponse.json(res);
    }

    if (action === 'whale_alerts') {
      const alerts = await agent.getWhaleAlerts();
      return NextResponse.json(alerts);
    }

    return NextResponse.json({ error: 'Action not supported' }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to process agent operation' }, { status: 500 });
  }
}
