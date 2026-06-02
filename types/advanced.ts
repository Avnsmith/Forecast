import { Market, User, Prediction, Agent } from './index';

export interface Wallet {
  id: string;
  user_id: string;
  address: string;
  chain_id: number;
  usdc_balance: number;
  eurc_balance: number;
  created_at: string;
}

export interface Transaction {
  id: string;
  wallet_id: string;
  hash: string;
  type: 'deposit' | 'withdraw' | 'trade' | 'subscribe' | 'reward';
  token: string;
  amount: number;
  status: 'pending' | 'success' | 'failed';
  timestamp: string;
}

export interface AgentWallet {
  id: string;
  agent_id: string;
  address: string;
  treasury_balance: number;
  total_revenue: number;
  created_at: string;
}

export interface UserReputation {
  id: string;
  user_id: string;
  accuracy: number;
  win_rate: number;
  reputation_score: number;
  forecast_score_contribution: number;
  updated_at: string;
}

export interface ForecastScore {
  id: string;
  market_id: string;
  score: number;
  probability: number;
  volume: number;
  liquidity: number;
  news_sentiment: number;
  agent_confidence: number;
  created_at: string;
}

export interface MarketSnapshot {
  id: string;
  market_id: string;
  probability: number;
  volume: number;
  liquidity: number;
  timestamp: string;
}

export interface WhaleEvent {
  id: string;
  market_id: string;
  market_title: string;
  wallet: string;
  type: 'buy_yes' | 'buy_no' | 'sell_yes' | 'sell_no';
  amount: number;
  impact: 'low' | 'medium' | 'high';
  timestamp: string;
}

export interface AuditLog {
  id: string;
  user_id?: string;
  action: string;
  details: string;
  ip_address?: string;
  timestamp: string;
}

export interface Payment {
  id: string;
  user_id: string;
  wallet_address: string;
  amount: number;
  plan: 'free' | 'forecast_pro' | 'whale_pro' | 'institutional';
  status: 'success' | 'failed';
  tx_hash: string;
  created_at: string;
}

export interface Reward {
  id: string;
  user_id: string;
  type: 'top_forecaster' | 'top_analyst' | 'community_contributor';
  amount: number;
  status: 'pending' | 'distributed';
  tx_hash?: string;
  created_at: string;
}
