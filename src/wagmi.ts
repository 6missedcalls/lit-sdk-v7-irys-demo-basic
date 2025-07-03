import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import {
  arbitrum,
  base,
  mainnet,
  optimism,
  polygon,
  sepolia,
} from 'wagmi/chains';
import dotenv from 'dotenv';
dotenv.config();

export const config = getDefaultConfig({
  appName: 'Lit SDK v7 x Irys',
  projectId: process.env.NEXT_PUBLIC_PROJECT_ID || 'id-should-be-here',
  chains: [
    mainnet,
    polygon,
    optimism,
    arbitrum,
    base,
    ...(process.env.NEXT_PUBLIC_ENABLE_TESTNETS === 'true' ? [sepolia] : []),
  ],
  ssr: true,
});