export interface User {
  id: string;
  wallet_address: string;
  email?: string;
  created_at: string;
  reputation_score?: number;
}

export interface Prediction {
  id: string;
  user_id: string;
  market_id: string;
  prediction: string; // "YES" or "NO"
  confidence: number; // 0-100
  result?: string; // "YES", "NO", or null
  created_at: string;
  title?: string; // Market title cache
  probability?: number;
}

export interface Agent {
  id: string;
  name: string;
  accuracy: number;
  subscribers: number;
  price: number; // monthly USDC sub price
  category: string;
  revenue: number;
  avatar_url?: string;
  description?: string;
}

export interface Report {
  id: string;
  agent_id: string;
  market_id: string;
  content: string; // JSON containing bull, bear, consensus
  created_at: string;
}

export interface Subscription {
  id: string;
  user_id: string;
  agent_id: string;
  status: 'active' | 'expired';
  created_at: string;
}

export interface Market {
  id: string;
  title: string;
  probability: number; // e.g. 0.52 for 52%
  volume: number; // USDC
  liquidity: number; // USDC
  category: string;
  trend: 'up' | 'down' | 'stable';
  description?: string;
  end_date?: string;
  image?: string;
}

export interface WhaleAlert {
  id: string;
  market_title: string;
  amount: number; // USDC
  type: 'buy_yes' | 'buy_no' | 'sell_yes' | 'sell_no';
  timestamp: string;
  wallet: string;
}
