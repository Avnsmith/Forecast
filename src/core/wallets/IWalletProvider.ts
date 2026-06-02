export interface WalletSessionInfo {
  address: string;
  usdcBalance: number;
  eurcBalance: number;
  isConnected: boolean;
}

export interface IWalletProvider {
  createWallet(): Promise<WalletSessionInfo>;
  verifySession(address: string): Promise<boolean>;
}
