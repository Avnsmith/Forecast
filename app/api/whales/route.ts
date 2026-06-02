import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const anomalies = [
      { id: 'w1', market_title: "Will ETH hit $5,000 in 2026?", amount: 125000, type: 'buy_yes', timestamp: '12m ago', wallet: "0x7777...0eE", impact: "high" },
      { id: 'w2', market_title: "Will OpenAI announce GPT-5 before Q4 2026?", amount: 75000, type: 'buy_yes', timestamp: '24m ago', wallet: "0x34ba...f21", impact: "medium" },
      { id: 'w3', market_title: "Will the Fed cut interest rates in next meeting?", amount: 210000, type: 'buy_no', timestamp: '1h ago', wallet: "0x89e2...05a", impact: "high" }
    ];
    return NextResponse.json(anomalies);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to retrieve whale activities' }, { status: 500 });
  }
}
