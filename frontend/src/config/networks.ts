/** Hardhat's default local chain — matches `npx hardhat node`. */
export const HARDHAT_LOCAL_CHAIN_ID = 31337;

/** BNB Smart Chain testnet. */
export const BSC_TESTNET_CHAIN_ID = 97;

/** Chains the dApp can interact with. */
export const SUPPORTED_CHAIN_IDS = [HARDHAT_LOCAL_CHAIN_ID, BSC_TESTNET_CHAIN_ID] as const;

export type SupportedChainId = (typeof SUPPORTED_CHAIN_IDS)[number];

export const HARDHAT_LOCAL_NETWORK = {
  chainId: `0x${HARDHAT_LOCAL_CHAIN_ID.toString(16)}`,
  chainName: "Hardhat Local",
  nativeCurrency: {
    name: "Ether",
    symbol: "ETH",
    decimals: 18,
  },
  rpcUrls: ["http://127.0.0.1:8545"],
} as const;
