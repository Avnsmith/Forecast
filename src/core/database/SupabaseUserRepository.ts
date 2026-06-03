import { IUserRepository } from './IUserRepository';
import { User } from '@/types';
import { supabase } from '@/lib/supabase';

export class SupabaseUserRepository implements IUserRepository {
  public async getUserByWallet(address: string): Promise<User | null> {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('wallet_address', address.toLowerCase())
      .maybeSingle();

    if (error) {
      console.error('[SupabaseUserRepository] getUserByWallet failed:', error.message);
      return null;
    }

    return data;
  }

  public async registerUser(address: string, email?: string): Promise<User> {
    // Check if user already exists
    const existing = await this.getUserByWallet(address);
    if (existing) return existing;

    const { data, error } = await supabase
      .from('users')
      .insert({
        wallet_address: address.toLowerCase(),
        email: email || `${address.substring(0, 6)}@forecastos.io`,
      })
      .select('*')
      .single();

    if (error) {
      console.error('[SupabaseUserRepository] registerUser failed:', error.message);
      // Fallback
      return {
        id: `u-${Date.now()}`,
        wallet_address: address,
        created_at: new Date().toISOString(),
        reputation_score: 75
      };
    }

    return data;
  }

  public async getReputation(userId: string): Promise<number> {
    // If dynamic score isn't stored in the users table, check if reputation_score is present
    const { data, error } = await supabase
      .from('users')
      .select('reputation_score')
      .or(`id.eq.${userId},wallet_address.eq.${userId.toLowerCase()}`)
      .maybeSingle();

    if (error || !data) {
      return 75; // Default score
    }

    return Number(data.reputation_score) || 75;
  }

  public async incrementReputation(userId: string, points: number): Promise<void> {
    const current = await this.getReputation(userId);
    const updated = current + points;

    await supabase
      .from('users')
      .update({ reputation_score: updated })
      .or(`id.eq.${userId},wallet_address.eq.${userId.toLowerCase()}`);
  }
}
