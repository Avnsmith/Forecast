import { ITransactionRepository } from './ITransactionRepository';
import { supabase } from '@/lib/supabase';

export class SupabaseTransactionRepository implements ITransactionRepository {
  private async resolveUserId(userIdOrAddress: string): Promise<string> {
    // If it's already a valid UUID, return it
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    if (uuidRegex.test(userIdOrAddress)) {
      return userIdOrAddress;
    }

    // Lookup user by wallet address
    const { data, error } = await supabase
      .from('users')
      .select('id')
      .eq('wallet_address', userIdOrAddress.toLowerCase())
      .maybeSingle();

    if (error || !data) {
      console.warn('[SupabaseTransactionRepository] Failed to resolve user ID for:', userIdOrAddress);
      // Create user on-the-fly to prevent constraint violation
      const { data: newUser } = await supabase
        .from('users')
        .insert({ wallet_address: userIdOrAddress.toLowerCase() })
        .select('id')
        .single();
      return newUser?.id || userIdOrAddress;
    }

    return data.id;
  }

  public async logTransaction(
    userId: string,
    hash: string,
    type: 'deposit' | 'withdraw' | 'trade' | 'subscribe' | 'reward',
    token: string,
    amount: number
  ): Promise<void> {
    const resolvedId = await this.resolveUserId(userId);

    const { error } = await supabase
      .from('transactions')
      .insert({
        wallet_id: resolvedId,
        hash,
        type,
        token,
        amount,
        status: 'success'
      });

    if (error) {
      console.error('[SupabaseTransactionRepository] logTransaction failed:', error.message);
    }
  }

  public async getHistory(userId: string): Promise<any[]> {
    const resolvedId = await this.resolveUserId(userId);

    const { data, error } = await supabase
      .from('transactions')
      .select('*')
      .eq('wallet_id', resolvedId)
      .order('timestamp', { ascending: false });

    if (error) {
      console.error('[SupabaseTransactionRepository] getHistory failed:', error.message);
      return [];
    }

    return (data || []).map(tx => ({
      id: tx.id,
      hash: tx.hash,
      type: tx.type,
      token: tx.token,
      amount: Number(tx.amount),
      timestamp: new Date(tx.timestamp).toLocaleDateString()
    }));
  }
}
