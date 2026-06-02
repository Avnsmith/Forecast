# ForecastOS Terminal MVP Setup Guide

ForecastOS is a premium, real-time Bloomberg-style prediction market intelligence terminal powered by autonomous AI agents, live Polymarket feeds, and USDC stablecoin transaction flows on Arc Testnet.

---

## Technical Stack Overview
- **Core Framework**: Next.js 15 App Router + TypeScript
- **State Management**: React Context, locally persistable DB states, modular class models
- **Styling**: Tailwind CSS + Bloomberg Light Mode styling system
- **Stablecoin Framework**: Circle AppKit, EIP-3009 local transaction flows
- **AI Core**: OpenAI chat intelligence completions
- **Database Engine**: Supabase integration

---

## Project Structure & Architecture
```
/app
  ├── /dashboard       --> Main Terminal HUD (Scoring indices, charts, history)
  ├── /markets         --> Live search, query, and sorting predictions directories
  │     └── /[id]      --> Specific detail views (orderbooks, probability progression charts)
  ├── /agents          --> USDC monthly subscriptions marketplaces
  ├── /chat            --> GPT-style real-time prediction chat agents
  ├── /profile         --> Unified balance and portfolio positions manager
  ├── /settings        --> custom node parameters settings
  └── /api             --> Node router integrations (chat, predictions, agents)
/lib
  ├── /circle          --> AppKit, EIP-3009 transactions models
  ├── /polymarket      --> CLOB price history cache mechanisms
  ├── /openai          --> Market summaries, bull/bear completions
  └── /supabase        --> Supabase connection & LocalDB state engine
/types                 --> Strict TypeScript interfaces
```

---

## Supabase Database Schemas

Execute the following DDL script inside your Supabase SQL Editor to provision the required database schema:

```sql
-- 1. Create Users Table
CREATE TABLE public.users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  wallet_address VARCHAR(255) UNIQUE NOT NULL,
  email VARCHAR(255),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- 2. Create Predictions Table
CREATE TABLE public.predictions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  market_id VARCHAR(255) NOT NULL,
  prediction VARCHAR(10) CHECK (prediction IN ('YES', 'NO')) NOT NULL,
  confidence INT CHECK (confidence >= 0 AND confidence <= 100) NOT NULL,
  result VARCHAR(10) CHECK (result IN ('YES', 'NO')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- 3. Create Agents Table
CREATE TABLE public.agents (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  accuracy NUMERIC(5, 2) NOT NULL,
  subscribers INT DEFAULT 0 NOT NULL,
  price NUMERIC(10, 2) NOT NULL
);

-- 4. Create Reports Table
CREATE TABLE public.reports (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  agent_id UUID REFERENCES public.agents(id) ON DELETE CASCADE NOT NULL,
  market_id VARCHAR(255) NOT NULL,
  content JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- 5. Create Subscriptions Table
CREATE TABLE public.subscriptions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  agent_id UUID REFERENCES public.agents(id) ON DELETE CASCADE NOT NULL,
  status VARCHAR(20) CHECK (status IN ('active', 'expired')) DEFAULT 'active' NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);
```

---

## Local Setup & Production Launch

### 1. Provision Environment Variable
Copy the template parameters config to `.env.local`:
```bash
cp env.example .env.local
```
Update your respective parameters (`OPENAI_API_KEY`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_CIRCLE_KIT_KEY`).

### 2. Install Packages & Start Local Engine
```bash
# Run local dev terminal
npm run dev
```
Navigate your browser to `http://localhost:3000` to launch the terminal HUD!

### 3. Production Compilation & Vercel Deployment
```bash
# Run production typechecks and compilation
npm run build
```
Once local compilation succeeds, deploy directly on Vercel:
1. Initialize git and push to GitHub:
   ```bash
   git init && git add . && git commit -m "feat: init ForecastOS MVP Terminal"
   ```
2. Navigate to [Vercel Dashboard](https://vercel.com/new).
3. Import your project, paste the environment variables from `.env.local`, and click **Deploy**.
