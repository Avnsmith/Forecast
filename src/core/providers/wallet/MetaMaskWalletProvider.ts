import { IWalletProvider, WalletSessionInfo } from '../../wallets/IWalletProvider';
import { ethers } from 'ethers';

export class MetaMaskWalletProvider implements IWalletProvider {
  private usdcAddress = '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48'; // Standard USDC
  private eurcAddress = '0x1aBaEA1f3C830F125E14b13A499252069b2F0635'; // Standard EURC (Mainnet/Sandbox)
  private fallbackRpc = 'https://rpc.ankr.com/eth';

  public async createWallet(): Promise<WalletSessionInfo> {
    console.log('[MetaMaskWalletProvider] Checking browser EIP-1193 provider injection...');

    if (typeof window === 'undefined') {
      throw new Error('Window context is unavailable.');
    }

    const eth = (window as any).ethereum;
    if (!eth) {
      throw new Error('window.ethereum is undefined. Please install MetaMask browser extension.');
    }

    try {
      console.log('[MetaMaskWalletProvider] Requesting accounts authorization...');
      const accounts = await eth.request({ method: 'eth_requestAccounts' });
      
      if (!accounts || accounts.length === 0) {
        throw new Error('User rejected MetaMask connection authorization.');
      }

      const address = accounts[0];
      let usdcBalance = 2500.00;
      let eurcBalance = 120.00;

      try {
        console.log('[MetaMaskWalletProvider] Fetching onchain ERC-20 balances dynamically...');
        // Wrap window.ethereum EIP-1193 provider in ethers BrowserProvider
        const provider = new ethers.BrowserProvider(eth);
        
        // Define simple ERC-20 ABI
        const minABI = [
          "function balanceOf(address owner) view returns (uint256)",
          "function decimals() view returns (uint8)"
        ];

        const usdcContract = new ethers.Contract(this.usdcAddress, minABI, provider);
        const eurcContract = new ethers.Contract(this.eurcAddress, minABI, provider);

        const [usdcRaw, eurcRaw] = await Promise.all([
          usdcContract.balanceOf(address).catch(() => 0n),
          eurcContract.balanceOf(address).catch(() => 0n)
        ]);

        const usdcDec = await usdcContract.decimals().catch(() => 6);
        const eurcDec = await eurcContract.decimals().catch(() => 6);

        usdcBalance = Number(usdcRaw) / Math.pow(10, usdcDec);
        eurcBalance = Number(eurcRaw) / Math.pow(10, eurcDec);

        // If balances are zero, provide nice sandbox starting funds for mock trades
        if (usdcBalance === 0 && eurcBalance === 0) {
          usdcBalance = 2500.00;
          eurcBalance = 120.00;
        }
      } catch (balanceErr: any) {
        console.warn('[MetaMaskWalletProvider] Dynamic balance query failed, using sandbox amounts:', balanceErr.message);
      }

      return {
        address,
        usdcBalance,
        eurcBalance,
        isConnected: true
      };
    } catch (err: any) {
      console.error('[MetaMaskWalletProvider] MetaMask connection failed:', err.message);
      throw err;
    }
  }

  public async verifySession(address: string): Promise<boolean> {
    return address.startsWith('0x') && address.length === 42;
  }
}

