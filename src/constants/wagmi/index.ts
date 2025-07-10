import {
  arbitrum,
  base,
  mainnet,
  optimism,
  polygon,
  sepolia,
  Chain,
} from 'wagmi/chains';
import { z } from 'zod';
import dotenv from 'dotenv';

const envSchema = z.object({
  NEXT_PUBLIC_PROJECT_ID: z.string().nonempty(),
  NEXT_PUBLIC_ENABLE_TESTNETS: z.string().nonempty(),
})

dotenv.config();

const env = envSchema.parse(process.env);

const WAGMI_APP_NAME = "Lit SDK v7 x Irys";
const WAGMI_PROJECT_ID = env.NEXT_PUBLIC_PROJECT_ID;

const WAGMI_CHAINS = [
  mainnet,
  polygon,
  optimism,
  arbitrum,
  base,
  ...(env.NEXT_PUBLIC_ENABLE_TESTNETS === 'true' ? [sepolia] : []),
] as [Chain, ...Chain[]];

export { WAGMI_APP_NAME, WAGMI_PROJECT_ID, WAGMI_CHAINS };