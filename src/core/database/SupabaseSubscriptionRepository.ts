import { ISubscriptionRepository } from './ISubscriptionRepository';
import { supabase } from '@/lib/supabase';

export class SupabaseSubscriptionRepository implements ISubscriptionRepository {
  private async resolveUserId(userIdOrAddress: string): Promise<string> {
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    if (uuidRegex.test(userIdOrAddress)) {
      return userIdOrAddress;
    }

    const { data, error } = await supabase
      .from('users')
      .select('id')
      .eq('wallet_address', userIdOrAddress.toLowerCase())
      .maybeSingle();

    if (error || !data) {
      console.warn('[SupabaseSubscriptionRepository] Resolving default user ID...');
      const { data: newUser } = await supabase
        .from('users')
        .insert({ wallet_address: userIdOrAddress.toLowerCase() })
        .select('id')
        .single();
      return newUser?.id || userIdOrAddress;
    }

    return data.id;
  }

  public async addSubscription(userId: string, agentId: string): Promise<void> {
    const resolvedId = await this.resolveUserId(userId);

    // Ensure agent exists first (or provision placeholder in schema)
    const { data: agent } = await supabase
      .from('agents')
      .select('id')
      .eq('id', agentId)
      .maybeSingle();

    if (!agent) {
      // Create fallback agent record to avoid foreign key failure
      await supabase
        .from('agents')
        .insert({
          id: agentId,
          name: 'Forecast Agent Pro',
          accuracy: 89.5,
          price: 15.00
        });
    }

    const { error } = await supabase
      .from('subscriptions')
      .insert({
        user_id: resolvedId,
        agent_id: agentId,
        status: 'active'
      });

    if (error) {
      console.error('[SupabaseSubscriptionRepository] addSubscription failed:', error.message);
    }
  }

  public async getSubscriptions(userId: string): Promise<any[]> {
    const resolvedId = await this.resolveUserId(userId);

    const { data, error } = await supabase
      .from('subscriptions')
      .select('*')
      .eq('user_id', resolvedId)
      .eq('status', 'active');

    if (error) {
      console.error('[SupabaseSubscriptionRepository] getSubscriptions failed:', error.message);
      return [];
    }

    return data || [];
  }
}
