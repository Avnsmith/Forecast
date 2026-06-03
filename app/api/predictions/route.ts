import { NextResponse } from 'next/server';
import { DatabaseService } from '@/src/core/database/DatabaseService';
import { supabase } from '@/lib/supabase';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const address = searchParams.get('address');
    if (!address) {
      return NextResponse.json({ error: 'Missing wallet address' }, { status: 400 });
    }

    const user = await DatabaseService.getUserByWallet(address);
    if (!user) {
      return NextResponse.json([]);
    }

    const { data, error } = await supabase
      .from('predictions')
      .select('*')
      .eq('user_id', user.id);

    if (error) throw error;
    return NextResponse.json(data || []);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { address, marketId, prediction, confidence } = body;
    
    if (!address || !marketId || !prediction || confidence === undefined) {
      return NextResponse.json({ error: 'Missing required parameters' }, { status: 400 });
    }

    // Direct User profile verification
    const user = await DatabaseService.getUserByWallet(address);
    if (!user) {
      return NextResponse.json({ error: 'User profile not registered' }, { status: 404 });
    }

    // Direct Supabase insert
    const { data, error } = await supabase
      .from('predictions')
      .insert({
        user_id: user.id,
        market_id: marketId,
        prediction,
        confidence
      })
      .select('*')
      .single();

    if (error) throw error;

    await DatabaseService.incrementReputation(address, 5);

    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
