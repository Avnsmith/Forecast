import { NextResponse } from 'next/server';
import { DatabaseService } from '@/src/core/database/DatabaseService';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { address, agentId, price } = body;

    if (!address || !agentId || price === undefined) {
      return NextResponse.json({ error: 'Missing required parameters' }, { status: 400 });
    }

    const user = await DatabaseService.getUserByWallet(address);
    if (!user) {
      return NextResponse.json({ error: 'User profile not found' }, { status: 404 });
    }

    await DatabaseService.addSubscription(address, agentId);

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
