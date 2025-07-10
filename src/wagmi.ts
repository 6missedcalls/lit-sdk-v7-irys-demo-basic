import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { WAGMI_APP_NAME, WAGMI_PROJECT_ID, WAGMI_CHAINS } from '@/constants';

export const config = getDefaultConfig({
  appName: WAGMI_APP_NAME,
  projectId: WAGMI_PROJECT_ID,
  chains: WAGMI_CHAINS,
  ssr: true,
});