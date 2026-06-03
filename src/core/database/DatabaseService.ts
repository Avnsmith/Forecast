import { IUserRepository } from './IUserRepository';
import { ITransactionRepository } from './ITransactionRepository';
import { ISubscriptionRepository } from './ISubscriptionRepository';
import { SupabaseUserRepository } from './SupabaseUserRepository';
import { SupabaseTransactionRepository } from './SupabaseTransactionRepository';
import { SupabaseSubscriptionRepository } from './SupabaseSubscriptionRepository';
import { User } from '@/types';

export class DatabaseService {
  private static userRepo: IUserRepository = new SupabaseUserRepository();
  private static txRepo: ITransactionRepository = new SupabaseTransactionRepository();
  private static subRepo: ISubscriptionRepository = new SupabaseSubscriptionRepository();


  public static setRepositories(
    user: IUserRepository,
    tx: ITransactionRepository,
    sub: ISubscriptionRepository
  ): void {
    this.userRepo = user;
    this.txRepo = tx;
    this.subRepo = sub;
  }

  public static async getUserByWallet(address: string): Promise<User | null> {
    return this.userRepo.getUserByWallet(address);
  }

  public static async registerUser(address: string, email?: string): Promise<User> {
    return this.userRepo.registerUser(address, email);
  }

  public static async getReputation(userId: string): Promise<number> {
    return this.userRepo.getReputation(userId);
  }

  public static async incrementReputation(userId: string, points: number): Promise<void> {
    return this.userRepo.incrementReputation(userId, points);
  }

  public static async logTransaction(
    userId: string,
    hash: string,
    type: 'deposit' | 'withdraw' | 'trade' | 'subscribe' | 'reward',
    token: string,
    amount: number
  ): Promise<void> {
    return this.txRepo.logTransaction(userId, hash, type, token, amount);
  }

  public static async getHistory(userId: string): Promise<any[]> {
    return this.txRepo.getHistory(userId);
  }

  public static async addSubscription(userId: string, agentId: string): Promise<void> {
    return this.subRepo.addSubscription(userId, agentId);
  }

  public static async getSubscriptions(userId: string): Promise<any[]> {
    return this.subRepo.getSubscriptions(userId);
  }
}
