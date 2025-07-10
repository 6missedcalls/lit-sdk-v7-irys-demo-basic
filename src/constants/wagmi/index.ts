import {
  arbitrum,
  base,
  mainnet,
  optimism,
  polygon,
  sepolia,
  Chain,
} from 'wagmi/chains';
import dotenv from 'dotenv';
dotenv.config();

const WAGMI_APP_NAME: string = "Lit SDK v7 x Irys";
const WAGMI_PROJECT_ID: string = process.env.NEXT_PUBLIC_PROJECT_ID || "";

const WAGMI_CHAINS = [
  mainnet,
  polygon,
  optimism,
  arbitrum,
  base,
  ...(process.env.NEXT_PUBLIC_ENABLE_TESTNETS === 'true' ? [sepolia] : []),
] as [Chain, ...Chain[]];

export { WAGMI_APP_NAME, WAGMI_PROJECT_ID, WAGMI_CHAINS };