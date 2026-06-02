import { IWalletProvider, WalletSessionInfo } from '../../wallets/IWalletProvider';

export class MockWalletProvider implements IWalletProvider {
  public async createWallet(): Promise<WalletSessionInfo> {
    console.log(`[MockWalletProvider] Emulating key generation flow...`);
    return {
      address: "0x4eA38E165d38BDeF3E311b846F25870A19B9",
      usdcBalance: 1540.50,
      eurcBalance: 320.00,
      isConnected: true
    };
  }

  public async verifySession(address: string): Promise<boolean> {
    return address.startsWith("0x") && address.length === 42;
  }
}
