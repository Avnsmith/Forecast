-- SQL Schema DDL scripts for ForecastOS Production DB
-- Settle on Supabase SQL Editor to provision tables.

-- 1. Users Database
CREATE TABLE IF NOT EXISTS public.users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  wallet_address VARCHAR(255) UNIQUE NOT NULL,
  email VARCHAR(255),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- 2. Wallets Database (Circle AppKit Onboarding)
CREATE TABLE IF NOT EXISTS public.wallets (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  address VARCHAR(255) UNIQUE NOT NULL,
  chain_id INT NOT NULL,
  usdc_balance NUMERIC(15, 6) DEFAULT 0.00 NOT NULL,
  eurc_balance NUMERIC(15, 6) DEFAULT 0.00 NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- 3. AI Forecast Agents Database
CREATE TABLE IF NOT EXISTS public.agents (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  accuracy NUMERIC(5, 2) NOT NULL,
  subscribers INT DEFAULT 0 NOT NULL,
  price NUMERIC(10, 2) NOT NULL
);

-- 4. Agent Treasury Wallets Database
CREATE TABLE IF NOT EXISTS public.agent_wallets (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  agent_id UUID REFERENCES public.agents(id) ON DELETE CASCADE NOT NULL,
  address VARCHAR(255) UNIQUE NOT NULL,
  treasury_balance NUMERIC(15, 6) DEFAULT 0.00 NOT NULL,
  total_revenue NUMERIC(15, 6) DEFAULT 0.00 NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- 5. Subscriptions Database (Premium Billing)
CREATE TABLE IF NOT EXISTS public.subscriptions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  agent_id UUID REFERENCES public.agents(id) ON DELETE CASCADE NOT NULL,
  status VARCHAR(20) CHECK (status IN ('active', 'expired')) DEFAULT 'active' NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- 6. Payments Database (EIP-3009 Audits)
CREATE TABLE IF NOT EXISTS public.payments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  wallet_address VARCHAR(255) NOT NULL,
  amount NUMERIC(10, 2) NOT NULL,
  plan VARCHAR(50) CHECK (plan IN ('free', 'forecast_pro', 'whale_pro', 'institutional')) NOT NULL,
  status VARCHAR(20) CHECK (status IN ('success', 'failed')) NOT NULL,
  tx_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- 7. Transactions Database (Circle Web3 Logs)
CREATE TABLE IF NOT EXISTS public.transactions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  wallet_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  hash VARCHAR(255) UNIQUE NOT NULL,
  type VARCHAR(50) CHECK (type IN ('deposit', 'withdraw', 'trade', 'subscribe', 'reward')) NOT NULL,
  token VARCHAR(10) NOT NULL,
  amount NUMERIC(15, 6) NOT NULL,
  status VARCHAR(20) CHECK (status IN ('pending', 'success', 'failed')) DEFAULT 'success' NOT NULL,
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- 8. Predictions Database (Reputation tracking)
CREATE TABLE IF NOT EXISTS public.predictions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  market_id VARCHAR(255) NOT NULL,
  prediction VARCHAR(10) CHECK (prediction IN ('YES', 'NO')) NOT NULL,
  confidence INT CHECK (confidence >= 0 AND confidence <= 100) NOT NULL,
  result VARCHAR(10) CHECK (result IN ('YES', 'NO')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- 9. Whale Events Database (Whale Radar)
CREATE TABLE IF NOT EXISTS public.whale_events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  market_id VARCHAR(255) NOT NULL,
  market_title VARCHAR(255) NOT NULL,
  wallet VARCHAR(255) NOT NULL,
  type VARCHAR(20) CHECK (type IN ('buy_yes', 'buy_no', 'sell_yes', 'sell_no')) NOT NULL,
  amount NUMERIC(15, 6) NOT NULL,
  impact VARCHAR(10) CHECK (impact IN ('low', 'medium', 'high')) NOT NULL,
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);
