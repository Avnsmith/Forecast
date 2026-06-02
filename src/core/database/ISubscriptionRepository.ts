export interface ISubscriptionRepository {
  addSubscription(userId: string, agentId: string): Promise<void>;
  getSubscriptions(userId: string): Promise<any[]>;
}
