import { IUserRepository } from './IUserRepository';
import { User } from '@/types';

export class MockUserRepository implements IUserRepository {
  private users: User[] = [
    { id: 'u1', wallet_address: "0x4eA38E165d38BDeF3E311b846F25870A19B9", email: "user@forecastos.io", created_at: new Date().toISOString() }
  ];
  private reputation: Record<string, number> = { 'u1': 82 };

  public async getUserByWallet(address: string): Promise<User | null> {
    return this.users.find(u => u.wallet_address === address) || null;
  }

  public async registerUser(address: string, email?: string): Promise<User> {
    const newUser: User = {
      id: `u-${Date.now()}`,
      wallet_address: address,
      email,
      created_at: new Date().toISOString()
    };
    this.users.push(newUser);
    return newUser;
  }

  public async getReputation(userId: string): Promise<number> {
    return this.reputation[userId] || 75;
  }

  public async incrementReputation(userId: string, points: number): Promise<void> {
    this.reputation[userId] = (this.reputation[userId] || 75) + points;
  }
}
