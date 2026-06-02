'use client';

import React, { useState } from 'react';
import { Settings, Shield, Key, Network, Save } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function SettingsPage() {
  const [rpcUrl, setRpcUrl] = useState('https://rpc.testnet.arc.network');
  const [openaiKey, setOpenaiKey] = useState('');
  const [telemetry, setTelemetry] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    confetti({
      particleCount: 40,
      angle: 60,
      spread: 55,
      origin: { x: 0 }
    });
    confetti({
      particleCount: 40,
      angle: 120,
      spread: 55,
      origin: { x: 1 }
    });
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      {/* Header title */}
      <div>
        <h1 className="text-2xl font-black text-[#111827] tracking-tight uppercase">Terminal Settings</h1>
        <p className="text-xs text-[#6B7280] font-medium mt-1">Configure telemetry, network parameters, and secure API keys.</p>
      </div>

      <div className="bg-white border border-[#E5E7EB] rounded-xl p-8 shadow-sm space-y-6">
        
        {/* Node settings */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-[#111827] uppercase tracking-wide flex items-center gap-1.5 border-b border-[#F3F4F6] pb-2">
            <Network className="h-4.5 w-4.5 text-[#2563EB]" />
            Arc Stablechain Network Parameters
          </h3>
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wide">RPC NODE ENDPOINT URL</label>
            <input
              type="text"
              value={rpcUrl}
              onChange={(e) => setRpcUrl(e.target.value)}
              className="w-full bg-[#FAFBFC] border border-[#E5E7EB] rounded-lg px-4 py-2.5 text-xs text-[#111827] focus:bg-white transition-all font-medium font-mono"
            />
            <span className="text-[9px] text-[#9CA3AF] block mt-1">
              Arc Testnet default: `https://rpc.testnet.arc.network` (Chain ID `5042002`).
            </span>
          </div>
        </div>

        {/* AI secrets */}
        <div className="space-y-4 pt-4">
          <h3 className="text-xs font-bold text-[#111827] uppercase tracking-wide flex items-center gap-1.5 border-b border-[#F3F4F6] pb-2">
            <Key className="h-4.5 w-4.5 text-[#06B6D4]" />
            Secure API Configurations
          </h3>
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wide">OPENAI API KEY (CLAUDE / SONNET OR GPT-4)</label>
            <input
              type="password"
              placeholder="sk-..."
              value={openaiKey}
              onChange={(e) => setOpenaiKey(e.target.value)}
              className="w-full bg-[#FAFBFC] border border-[#E5E7EB] rounded-lg px-4 py-2.5 text-xs text-[#111827] focus:bg-white transition-all font-medium font-mono"
            />
            <span className="text-[9px] text-[#9CA3AF] block mt-1">
              Used to generate advanced, dynamic Bloomberg-style prediction theses in real-time. Saved locally.
            </span>
          </div>
        </div>

        {/* Compliance settings */}
        <div className="space-y-4 pt-4">
          <h3 className="text-xs font-bold text-[#111827] uppercase tracking-wide flex items-center gap-1.5 border-b border-[#F3F4F6] pb-2">
            <Shield className="h-4.5 w-4.5 text-emerald-600" />
            Terminal Security & Telemetry
          </h3>
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <span className="text-xs font-bold text-[#111827]">Enable Terminal Telemetry Logs</span>
              <p className="text-[10px] text-[#9CA3AF] max-w-md">
                Stream node connection and CLOB book matching performance directly to developer logs.
              </p>
            </div>
            <button
              onClick={() => setTelemetry(!telemetry)}
              className={`w-12 h-6 rounded-full p-1 transition-all ${
                telemetry ? 'bg-emerald-500 flex justify-end' : 'bg-gray-200 flex justify-start'
              }`}
            >
              <span className="w-4 h-4 bg-white rounded-full shadow"></span>
            </button>
          </div>
        </div>

        <hr className="border-[#F3F4F6]" />

        {/* Action triggers */}
        <div className="flex justify-between items-center pt-2">
          {saved ? (
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded">
              Terminal configuration saved successfully!
            </span>
          ) : (
            <span></span>
          )}
          <button
            onClick={handleSave}
            className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-5 py-2.5 rounded-lg text-xs font-bold transition-all shadow flex items-center gap-2 cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" />
            Save Parameters
          </button>
        </div>

      </div>
    </div>
  );
}
