'use client';

import React, { useState, useEffect } from 'react';
import { useWallet } from '@/components/Shell';
import { Award, Cpu, ShieldCheck, User, Users, Check, AlertTriangle, HelpCircle } from 'lucide-react';
import { DatabaseService } from '@/src/core/database/DatabaseService';
import { Agent } from '@/types';
import confetti from 'canvas-confetti';

export default function Agents() {
  const { isConnected, address, usdcBalance, subscribeToAgent } = useWallet();
  const [agents, setAgents] = useState<Agent[]>([]);
  const [activeSubs, setActiveSubs] = useState<string[]>([]);
  const [loadingMap, setLoadingMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    // Populate standard financial specialist forecast agents
    const list: Agent[] = [
      { id: 'agent-1', name: "Crypto Macro Specialist", accuracy: 89.4, subscribers: 1250, price: 15.00, category: "Crypto", revenue: 18750 },
      { id: 'agent-2', name: "AI Tech Lead", accuracy: 92.1, subscribers: 840, price: 25.00, category: "Tech", revenue: 21000 },
      { id: 'agent-3', name: "Political / Election Intel", accuracy: 86.8, subscribers: 2100, price: 30.00, category: "Politics", revenue: 63000 },
      { id: 'agent-4', name: "Macro Economic Forecaster", accuracy: 84.5, subscribers: 620, price: 20.00, category: "Macro", revenue: 12400 }
    ];
    setAgents(list);

    if (isConnected && address) {
      const fetchSubs = async () => {
        try {
          const subs = await DatabaseService.getSubscriptions(address);
          setActiveSubs(subs.map(s => s.agent_id));
        } catch (err) {
          console.error("Failed to fetch subscriptions:", err);
        }
      };
      fetchSubs();
    }
  }, [isConnected, address]);

  const handleSubscribe = async (agentId: string, price: number) => {
    if (!isConnected) return;
    setLoadingMap(prev => ({ ...prev, [agentId]: true }));
    
    // Trigger EIP-3009 simulation
    const success = await subscribeToAgent(agentId, price);
    if (success) {
      setActiveSubs(prev => [...prev, agentId]);
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 }
      });
    } else {
      alert("Insufficient USDC Balance on Arc Testnet! Please fund your wallet.");
    }
    setLoadingMap(prev => ({ ...prev, [agentId]: false }));
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header banner */}
      <div>
        <h1 className="text-2xl font-black text-[#111827] tracking-tight uppercase">AI Forecast Agents Marketplace</h1>
        <p className="text-xs text-[#6B7280] font-medium mt-1">
          Subscribe to premium, autonomous forecasting agents. Settle gasless USDC payments instantly on Arc Testnet.
        </p>
      </div>

      {/* Agents Marketplace Display grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {agents.map((agent) => {
          const isSubbed = activeSubs.includes(agent.id);
          const isPending = loadingMap[agent.id];

          return (
            <div key={agent.id} className="bg-white border border-[#E5E7EB] rounded-xl p-6 shadow-sm flex flex-col justify-between space-y-6 hover:border-blue-400 transition-all">
              <div className="space-y-4">
                {/* Header Profile card */}
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-blue-50 flex items-center justify-center text-[#2563EB]">
                      <Cpu className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-sm text-[#111827] leading-tight">{agent.name}</h3>
                      <span className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wide">Category: {agent.category}</span>
                    </div>
                  </div>

                  {/* Accuracy rate Badge */}
                  <div className="text-right">
                    <span className="text-[10px] font-bold text-[#9CA3AF] block uppercase tracking-wide">ACCURACY RATING</span>
                    <span className="text-sm font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                      {agent.accuracy}%
                    </span>
                  </div>
                </div>

                <hr className="border-[#F3F4F6]" />

                {/* Sub info analytics */}
                <div className="grid grid-cols-3 gap-4 bg-[#FAFBFC] border border-[#E5E7EB] p-4 rounded-lg text-xs">
                  <div>
                    <span className="text-[9px] font-extrabold text-[#9CA3AF] block uppercase tracking-wide">Subscribers</span>
                    <span className="text-sm font-extrabold text-[#111827] flex items-center gap-1 mt-0.5">
                      <Users className="h-3.5 w-3.5 text-[#2563EB]" />
                      {agent.subscribers}
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] font-extrabold text-[#9CA3AF] block uppercase tracking-wide">Total Revenue</span>
                    <span className="text-sm font-extrabold text-[#111827] mt-0.5 block">${agent.revenue.toLocaleString()}</span>
                  </div>
                  <div>
                    <span className="text-[9px] font-extrabold text-[#9CA3AF] block uppercase tracking-wide">Pricing</span>
                    <span className="text-sm font-extrabold text-blue-600 mt-0.5 block">${agent.price} USDC/mo</span>
                  </div>
                </div>
              </div>

              {/* Action purchase section */}
              <div>
                {isSubbed ? (
                  <div className="w-full bg-emerald-50 border border-emerald-100 text-emerald-600 py-3 rounded-lg text-xs font-bold text-center flex items-center justify-center gap-2">
                    <Check className="h-4 w-4" />
                    Premium Subscription Active
                  </div>
                ) : (
                  <button
                    onClick={() => handleSubscribe(agent.id, agent.price)}
                    disabled={!isConnected || isPending}
                    className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] disabled:bg-blue-300 text-white py-3 rounded-lg text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isPending ? 'Settle EIP-3009 Transact...' : `Subscribe for $${agent.price} USDC / Month`}
                  </button>
                )}
                {!isConnected && (
                  <p className="text-[10px] text-center text-[#9CA3AF] mt-2 font-medium">
                    * Wallet connection is required to settle USDC authorizations.
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
