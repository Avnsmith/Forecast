import { ISubscriptionRepository } from './ISubscriptionRepository';

export class MockSubscriptionRepository implements ISubscriptionRepository {
  private subs: any[] = [
    { id: 's1', user_id: 'u1', agent_id: 'agent-1', status: 'active', created_at: new Date().toISOString() }
  ];

  public async addSubscription(userId: string, agentId: string): Promise<void> {
    this.subs.push({
      id: `sub-${Date.now()}`,
      user_id: userId,
      agent_id: agentId,
      status: 'active',
      created_at: new Date().toISOString()
    });
  }

  public async getSubscriptions(userId: string): Promise<any[]> {
    return this.subs;
  }
}
