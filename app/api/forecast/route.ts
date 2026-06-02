import { NextResponse } from 'next/server';
import { AgentRuntime } from '@/lib/agents/agent-runtime';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { marketId, question } = body;
    if (!marketId || !question) {
      return NextResponse.json({ error: 'Missing parameters' }, { status: 400 });
    }

    const report = await AgentRuntime.synthesizeReport(marketId, question);
    return NextResponse.json(report);
  } catch (error) {
    console.error("Forecast API execution error:", error);
    return NextResponse.json({ error: 'Failed to synthesize forecasting report' }, { status: 500 });
  }
}
