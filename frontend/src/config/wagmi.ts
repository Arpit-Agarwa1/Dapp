import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { http } from "wagmi";
import { bscTestnet, hardhat } from "wagmi/chains";
import { HARDHAT_LOCAL_CHAIN_ID } from "./networks";

/** Hardhat local chain with explicit RPC for `npx hardhat node`. */
export const hardhatLocal = {
  ...hardhat,
  id: HARDHAT_LOCAL_CHAIN_ID,
  name: "Hardhat Local",
  rpcUrls: {
    default: { http: ["http://127.0.0.1:8545"] },
    public: { http: ["http://127.0.0.1:8545"] },
  },
} as const;

const walletConnectProjectId = import.meta.env.VITE_WALLETCONNECT_PROJECT_ID;

if (!walletConnectProjectId) {
  console.warn(
    "Missing VITE_WALLETCONNECT_PROJECT_ID. Create a free ID at https://cloud.walletconnect.com and add it to frontend/.env",
  );
}

/** Shared wagmi config used by RainbowKit and contract hooks. */
export const wagmiConfig = getDefaultConfig({
  appName: "SimpleStorage dApp",
  projectId: walletConnectProjectId ?? "00000000000000000000000000000000",
  chains: [hardhatLocal, bscTestnet],
  transports: {
    [hardhatLocal.id]: http("http://127.0.0.1:8545"),
    [bscTestnet.id]: http("https://data-seed-prebsc-1-s1.binance.org:8545"),
  },
  ssr: false,
});
