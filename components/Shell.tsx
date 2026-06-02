'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  TrendingUp, 
  LayoutDashboard, 
  Search, 
  Users, 
  MessageSquare, 
  User, 
  Settings, 
  Wallet,
  Globe,
  Loader2,
  DollarSign,
  Award
} from 'lucide-react';
import { WalletService } from '@/src/core/wallets/WalletService';
import { PaymentService } from '@/src/core/payments/PaymentService';
import { DatabaseService } from '@/src/core/database/DatabaseService';

interface WalletContextType {
  isConnected: boolean;
  address: string;
  usdcBalance: number;
  eurcBalance: number;
  history: any[];
  reputation: number;
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
  subscribeToAgent: (agentId: string, price: number) => Promise<boolean>;
  savePrediction: (marketId: string, prediction: string, confidence: number) => void;
  predictions: any[];
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export function WalletProvider({ children }: { children: React.ReactNode }) {
  const [isConnected, setIsConnected] = useState(false);
  const [address, setAddress] = useState('');
  const [usdcBalance, setUsdcBalance] = useState(0);
  const [eurcBalance, setEurcBalance] = useState(0);
  const [history, setHistory] = useState<any[]>([]);
  const [predictions, setPredictions] = useState<any[]>([]);
  const [reputation, setReputation] = useState(82);

  useEffect(() => {
    const saved = localStorage.getItem('wallet_connected');
    if (saved === 'true') {
      simulateConnect();
    }
  }, []);

  const simulateConnect = async () => {
    const info = await WalletService.createWallet();
    setIsConnected(true);
    setAddress(info.address);
    setUsdcBalance(info.usdcBalance);
    setEurcBalance(info.eurcBalance);
    
    const logs = await DatabaseService.getHistory('u1');
    setHistory(logs);

    const score = await DatabaseService.getReputation('u1');
    setReputation(score);
    
    localStorage.setItem('wallet_connected', 'true');
  };

  const connectWallet = async () => {
    await simulateConnect();
  };

  const disconnectWallet = () => {
    setIsConnected(false);
    setAddress('');
    setUsdcBalance(0);
    setEurcBalance(0);
    localStorage.removeItem('wallet_connected');
  };

  const subscribeToAgent = async (agentId: string, price: number): Promise<boolean> => {
    if (!isConnected) return false;
    if (usdcBalance < price) return false;
    
    const res = await PaymentService.executePayment(address, "0xAgentTreasury", price);
    if (res.success) {
      setUsdcBalance(prev => parseFloat((prev - price).toFixed(2)));
      await DatabaseService.addSubscription('u1', agentId);
      await DatabaseService.logTransaction('u1', res.txHash, 'subscribe', 'USDC', price);
      
      const logs = await DatabaseService.getHistory('u1');
      setHistory(logs);
      return true;
    }
    return false;
  };

  const handleSavePrediction = async (marketId: string, prediction: string, confidence: number) => {
    await DatabaseService.incrementReputation('u1', 5);
    const score = await DatabaseService.getReputation('u1');
    setReputation(score);
  };

  return (
    <WalletContext.Provider value={{
      isConnected,
      address,
      usdcBalance,
      eurcBalance,
      history,
      reputation,
      connectWallet,
      disconnectWallet,
      subscribeToAgent,
      savePrediction: handleSavePrediction,
      predictions
    }}>
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const context = useContext(WalletContext);
  if (!context) throw new Error('useWallet must be used inside a WalletProvider');
  return context;
}

export default function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { isConnected, address, usdcBalance, reputation, connectWallet, disconnectWallet } = useWallet();
  const [isConnecting, setIsConnecting] = useState(false);

  const handleConnect = async () => {
    setIsConnecting(true);
    await connectWallet();
    setIsConnecting(false);
  };

  const navItems = [
    { name: 'Terminal', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Markets', path: '/markets', icon: Search },
    { name: 'Agents', path: '/agents', icon: Users },
    { name: 'AI Chat', path: '/chat', icon: MessageSquare },
    { name: 'Pricing', path: '/pricing', icon: DollarSign },
    { name: 'Reputation', path: '/reputation', icon: Award },
    { name: 'Profile', path: '/profile', icon: User },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-[#FAFBFC] text-[#111827] overflow-hidden antialiased">
      <aside className="w-64 bg-white border-r border-[#E5E7EB] flex flex-col justify-between z-10">
        <div>
          <div className="h-16 flex items-center px-6 border-b border-[#E5E7EB]">
            <Link href="/" className="flex items-center gap-2">
              <Globe className="h-6 w-6 text-[#2563EB]" />
              <span className="font-bold text-lg tracking-tight uppercase">Forecast<span className="text-[#06B6D4]">OS</span></span>
            </Link>
          </div>

          <nav className="p-4 space-y-1">
            {navItems.map((item) => {
              const active = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    active 
                      ? 'bg-[#2563EB]/5 text-[#2563EB]' 
                      : 'text-[#4B5563] hover:bg-[#FAFBFC] hover:text-[#111827]'
                  }`}
                >
                  <item.icon className={`h-4 w-4 ${active ? 'text-[#2563EB]' : 'text-[#9CA3AF]'}`} />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-[#E5E7EB] bg-white">
          {isConnected ? (
            <div className="space-y-3">
              <div className="bg-[#FAFBFC] p-3 rounded-lg border border-[#E5E7EB]">
                <div className="flex items-center justify-between text-xs text-[#6B7280]">
                  <span>USDC Gas Balance</span>
                  <span className="font-semibold text-emerald-600">Arc Testnet</span>
                </div>
                <div className="text-xl font-bold mt-1 text-[#111827] flex items-center">
                  <span className="text-[#9CA3AF] mr-1 text-sm font-normal">$</span>
                  {usdcBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </div>
                <div className="text-[10px] text-[#9CA3AF] mt-1 truncate">
                  {address}
                </div>
              </div>
              <button
                onClick={disconnectWallet}
                className="w-full py-2 border border-[#E5E7EB] hover:bg-red-50 hover:text-red-600 hover:border-red-100 rounded-lg text-xs font-semibold text-[#4B5563] transition-colors"
              >
                Disconnect Terminal
              </button>
            </div>
          ) : (
            <button
              onClick={handleConnect}
              disabled={isConnecting}
              className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] disabled:bg-blue-300 text-white py-2.5 rounded-lg text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-2"
            >
              {isConnecting ? (
                <>
                  <Loader2 className="h-3 w-3 animate-spin" />
                  Connecting SDK...
                </>
              ) : (
                <>
                  <Wallet className="h-3.5 w-3.5" />
                  Connect Wallet
                </>
              )}
            </button>
          )}
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 bg-white border-b border-[#E5E7EB] flex items-center justify-between px-8">
          <div className="flex items-center gap-6">
            <span className="text-xs font-semibold tracking-wider text-[#9CA3AF] uppercase">ForecastOS Terminal v1.2.0</span>
            <div className="h-4 w-px bg-[#E5E7EB]"></div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-xs text-[#4B5563] font-medium">Arc Node Connected</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="bg-[#FAFBFC] border border-[#E5E7EB] text-[#4B5563] rounded px-3 py-1 text-xs font-semibold flex items-center gap-2">
              <span className="text-[#9CA3AF]">USDC:</span>
              <span className="text-[#111827]">${isConnected ? usdcBalance : '0.00'}</span>
            </div>
            <div className="bg-[#FAFBFC] border border-[#E5E7EB] text-[#4B5563] rounded px-3 py-1 text-xs font-semibold flex items-center gap-2">
              <span className="text-[#9CA3AF]">Rep:</span>
              <span className="text-blue-600">{isConnected ? reputation : '--'}</span>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
