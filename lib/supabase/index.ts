import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder-project.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-anon-key';

// Initialize live Supabase client safely
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Memory storage to preserve data dynamically in client session when Supabase variables are unprovisioned
class LocalDB {
  private users: any[] = [];
  private predictions: any[] = [];
  private subscriptions: any[] = [];
  private reputation: Record<string, number> = {};

  constructor() {
    // Populate default session data
    this.users = [
      { id: 'u1', wallet_address: "0x4eA38E165d38BDeF3E311b846F25870A19B9", email: "user@forecastos.io", created_at: new Date().toISOString() }
    ];
    this.predictions = [
      { id: 'p1', user_id: 'u1', market_id: 'poly-1', prediction: 'YES', confidence: 85, created_at: new Date().toISOString() },
      { id: 'p2', user_id: 'u1', market_id: 'poly-2', prediction: 'YES', confidence: 90, created_at: new Date().toISOString() }
    ];
    this.subscriptions = [
      { id: 's1', user_id: 'u1', agent_id: 'agent-1', status: 'active', created_at: new Date().toISOString() }
    ];
  }

  getPredictions(userId: string) {
    return this.predictions.filter(p => p.user_id === userId);
  }

  savePrediction(userId: string, marketId: string, prediction: string, confidence: number) {
    const newPred = {
      id: `p-${Date.now()}`,
      user_id: userId,
      market_id: marketId,
      prediction,
      confidence,
      created_at: new Date().toISOString()
    };
    this.predictions.unshift(newPred);
    // Increase reputation score slightly
    this.reputation[userId] = (this.reputation[userId] || 75) + 5;
    return newPred;
  }

  getSubscriptions(userId: string) {
    return this.subscriptions.filter(s => s.user_id === userId && s.status === 'active');
  }

  addSubscription(userId: string, agentId: string) {
    const newSub = {
      id: `sub-${Date.now()}`,
      user_id: userId,
      agent_id: agentId,
      status: 'active',
      created_at: new Date().toISOString()
    };
    this.subscriptions.push(newSub);
    return newSub;
  }

  getReputation(userId: string): number {
    return this.reputation[userId] || 82; // default premium reputation
  }
}

export const localDB = new LocalDB();
