import { TransferService } from '../circle/wallet-service';

export interface AgentRevenueRecord {
  id: string;
  agent_id: string;
  source: 'subscription' | 'marketplace';
  amount: number;
  payer: string;
  timestamp: string;
}

// 1. Agent Revenue Manager
export class AgentRevenueManager {
  private static ledger: AgentRevenueRecord[] = [];

  public static async recordRevenue(record: AgentRevenueRecord): Promise<void> {
    this.ledger.unshift(record);
    console.log(`[AgentRevenue] Agent ${record.agent_id} received $${record.amount} USDC from ${record.payer}`);
  }

  public static async getRevenueByAgent(agentId: string): Promise<number> {
    return this.ledger
      .filter(r => r.agent_id === agentId)
      .reduce((sum, r) => sum + r.amount, 0);
  }
}

// 2. Treasury Manager
export class TreasuryManager {
  private static balances: Record<string, number> = {
    'agent-1': 2450.00, // Crypto Macro Specialist balance
    'agent-2': 1890.00, // AI Tech Lead balance
    'agent-3': 4120.00, // Political intel
    'agent-4': 950.00   // Macro forecast
  };

  public static async getBalance(agentId: string): Promise<number> {
    return this.balances[agentId] || 0;
  }

  public static async creditTreasury(agentId: string, amount: number): Promise<void> {
    this.balances[agentId] = (this.balances[agentId] || 0) + amount;
  }

  public static async distributeReward(
    agentId: string,
    recipientAddress: string,
    amount: number
  ): Promise<{ success: boolean; txHash: string }> {
    const current = this.balances[agentId] || 0;
    if (current < amount) {
      throw new Error(`[TreasuryManager] Insufficient treasury balance for agent ${agentId}`);
    }

    // Call transfer-service
    const res = await TransferService.sendUSDC("0xAgentTreasury", recipientAddress, amount);
    if (res.success) {
      this.balances[agentId] = current - amount;
      console.log(`[TreasuryManager] Distribute $${amount} USDC reward from agent ${agentId} to user ${recipientAddress}`);
    }
    return res;
  }
}
