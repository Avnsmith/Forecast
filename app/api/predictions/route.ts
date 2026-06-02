import { NextResponse } from 'next/server';
import { localDB } from '@/lib/supabase';

export async function GET() {
  try {
    const list = localDB.getPredictions('u1');
    return NextResponse.json(list);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to retrieve predictions' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { marketId, prediction, confidence } = body;
    if (!marketId || !prediction || !confidence) {
      return NextResponse.json({ error: 'Missing parameters' }, { status: 400 });
    }

    const saved = localDB.savePrediction('u1', marketId, prediction, confidence);
    return NextResponse.json(saved);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to save prediction position' }, { status: 500 });
  }
}
