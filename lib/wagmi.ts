import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { defineChain } from 'viem';
import { mainnet, sepolia } from 'wagmi/chains';

// Define Arc Testnet custom chain
export const arcTestnet = defineChain({
  id: 5042002,
  name: 'Arc Testnet',
  nativeCurrency: { name: 'Arc', symbol: 'ARC', decimals: 18 },
  rpcUrls: {
    default: { http: ['https://rpc.testnet.arc.network'] },
  },
  blockExplorers: {
    default: { name: 'ArcScan', url: 'https://testnet.arcscan.app' },
  },
});

export const config = getDefaultConfig({
  appName: 'ForecastOS',
  projectId: 'a571ea86422d0b5e90d5cc1db7e0129b', // Default placeholder or fallback WalletConnect project ID
  chains: [arcTestnet, mainnet, sepolia],
  ssr: true,
});
