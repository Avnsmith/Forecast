'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useWallet } from '@/components/Shell';
import { Send, Cpu, User, Loader2, Sparkles, AlertTriangle } from 'lucide-react';
import { getMarkets } from '@/lib/polymarket';
import { AgentRuntime } from '@/lib/agents/agent-runtime';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  analysis?: {
    title: string;
    probability: number;
    forecastScore: number;
    confidenceScore: number;
    bullThesis: string;
    bearThesis: string;
    consensus: string;
    whaleSignals: string[];
    auditedBy: string[];
  };
}

export default function Chat() {
  const { isConnected } = useWallet();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: "Hello! I am your autonomous Forecast Agent. Ask me about any Polymarket prediction target (e.g. 'Will ETH reach $5K in 2026?'), and I will coordinate my sub-agents to analyze live books, run whale filters, and generate an analytical report."
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage: Message = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: input
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const markets = await getMarkets();
      const query = userMessage.content.toLowerCase();
      
      const matched = markets.find(m => 
        query.includes("eth") || query.includes("ethereum") ? m.id === "poly-1" :
        query.includes("gpt") || query.includes("openai") ? m.id === "poly-2" :
        query.includes("fed") || query.includes("rate") ? m.id === "poly-3" :
        m.title.toLowerCase().split(' ').some(word => word.length > 3 && query.includes(word))
      ) || markets[0];

      // Run multi-agent research pipeline using AgentRuntime
      const report = await AgentRuntime.synthesizeReport(matched.id, userMessage.content);

      const agentMessage: Message = {
        id: `msg-${Date.now() + 1}`,
        role: 'assistant',
        content: `I've triggered my sub-agents to analyze the prediction market: **${report.title}**.\nHere is the multi-dimensional intelligence report audited by the consensus committee:`,
        analysis: report
      };

      setMessages(prev => [...prev, agentMessage]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, {
        id: `msg-err-${Date.now()}`,
        role: 'assistant',
        content: "I encountered an error parsing the live orderbooks. Please try querying again in a few seconds."
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-12rem)] max-w-5xl mx-auto bg-white border border-[#E5E7EB] rounded-xl shadow-sm overflow-hidden">
      
      {/* Top agent title bar */}
      <div className="h-14 border-b border-[#E5E7EB] bg-[#FAFBFC] px-6 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></div>
          <Cpu className="h-4 w-4 text-[#2563EB]" />
          <span className="font-bold text-xs uppercase tracking-wide text-[#111827]">ForecastOS AI Agent Runtime</span>
        </div>
        <span className="text-[10px] font-bold text-[#9CA3AF] uppercase">Consensus Audited</span>
      </div>

      {/* Messages viewport */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.map((m) => (
          <div key={m.id} className={`flex gap-4 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            
            {/* Left Agent Avatar */}
            {m.role === 'assistant' && (
              <div className="h-8 w-8 rounded-full bg-blue-50 flex items-center justify-center text-[#2563EB] shrink-0 border border-blue-100">
                <Cpu className="h-4.5 w-4.5" />
              </div>
            )}

            {/* Bubble */}
            <div className={`space-y-4 max-w-[80%] rounded-xl p-4 text-xs leading-relaxed font-medium ${
              m.role === 'user' 
                ? 'bg-[#2563EB] text-white' 
                : 'bg-[#FAFBFC] border border-[#E5E7EB] text-[#4B5563]'
            }`}>
              <p>{m.content}</p>

              {/* Advanced Bloomberg Terminal Analysis Box */}
              {m.analysis && (
                <div className="mt-4 pt-4 border-t border-[#E5E7EB] space-y-4 text-[#111827]">
                  <div className="grid grid-cols-3 gap-4 bg-white p-3 rounded-lg border border-[#E5E7EB] text-center">
                    <div>
                      <span className="text-[9px] font-bold text-[#9CA3AF] block uppercase tracking-wide">Odds</span>
                      <span className="text-sm font-black text-[#2563EB]">{m.analysis.probability}%</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-[#9CA3AF] block uppercase tracking-wide">Confidence</span>
                      <span className="text-sm font-black text-blue-600">{m.analysis.confidenceScore}%</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-[#9CA3AF] block uppercase tracking-wide">Forecast Score</span>
                      <span className="text-sm font-black text-emerald-600">{m.analysis.forecastScore}/100</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <span className="text-[9px] font-bold text-emerald-600 uppercase tracking-wide block">Bull Thesis</span>
                      <p className="text-[11px] text-[#4B5563] mt-0.5 leading-relaxed">{m.analysis.bullThesis}</p>
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-red-600 uppercase tracking-wide block">Bear Thesis</span>
                      <p className="text-[11px] text-[#4B5563] mt-0.5 leading-relaxed">{m.analysis.bearThesis}</p>
                    </div>
                    <div className="pt-2 border-t border-[#F3F4F6]">
                      <span className="text-[9px] font-bold text-blue-600 uppercase tracking-wide block">Consensus Outlook</span>
                      <p className="text-[11px] text-[#4B5563] mt-0.5 leading-relaxed">{m.analysis.consensus}</p>
                    </div>

                    {/* Whale Telemetry */}
                    <div className="p-3 bg-blue-50/50 rounded border border-blue-100/50 space-y-1">
                      <span className="text-[9px] font-bold text-blue-700 uppercase tracking-wide block">Whale Signals Extracted</span>
                      <ul className="list-disc list-inside text-[10px] text-[#4B5563] space-y-0.5">
                        {m.analysis.whaleSignals.map((s, i) => (
                          <li key={i}>{s}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Agent Audits */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {m.analysis.auditedBy.map((agentName, i) => (
                        <span key={i} className="text-[8px] font-bold text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">
                          {agentName}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right User Avatar */}
            {m.role === 'user' && (
              <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-white shrink-0 shadow">
                <User className="h-4 w-4" />
              </div>
            )}
          </div>
        ))}
        {loading && (
          <div className="flex gap-4">
            <div className="h-8 w-8 rounded-full bg-blue-50 flex items-center justify-center text-[#2563EB] shrink-0 border border-blue-100">
              <Cpu className="h-4.5 w-4.5 animate-pulse" />
            </div>
            <div className="bg-[#FAFBFC] border border-[#E5E7EB] rounded-xl p-4 text-xs font-semibold text-[#9CA3AF] flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin text-[#2563EB]" />
              Triggering multi-agent context query loops...
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input container box */}
      <div className="p-4 border-t border-[#E5E7EB] bg-white">
        <form onSubmit={handleSubmit} className="flex gap-3">
          <input
            type="text"
            placeholder="Ask about any market outcome (e.g. 'Will GPT-5 launch in 2026?')..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
            className="flex-1 bg-[#FAFBFC] border border-[#E5E7EB] rounded-lg px-4 py-2.5 text-xs text-[#111827] focus:bg-white transition-all font-medium placeholder-[#9CA3AF]"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="bg-[#2563EB] hover:bg-[#1D4ED8] disabled:bg-blue-300 text-white px-4 py-2.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 shadow"
          >
            <Send className="h-3.5 w-3.5" />
            Query
          </button>
        </form>
      </div>
    </div>
  );
}
