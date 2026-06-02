import { User } from '@/types';

export interface IUserRepository {
  getUserByWallet(address: string): Promise<User | null>;
  registerUser(address: string, email?: string): Promise<User>;
  getReputation(userId: string): Promise<number>;
  incrementReputation(userId: string, points: number): Promise<void>;
}
