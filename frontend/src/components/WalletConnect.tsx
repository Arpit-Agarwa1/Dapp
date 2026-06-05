import { ConnectButton } from "@rainbow-me/rainbowkit";
import { bscTestnet } from "wagmi/chains";
import { useAccount, useChainId, useSwitchChain } from "wagmi";
import {
  BSC_TESTNET_CHAIN_ID,
  HARDHAT_LOCAL_CHAIN_ID,
  SUPPORTED_CHAIN_IDS,
} from "../config/networks";
import { hardhatLocal } from "../config/wagmi";

/** RainbowKit wallet button plus quick network switch helpers. */
export function WalletConnect() {
  const { isConnected } = useAccount();
  const chainId = useChainId();
  const { switchChain, isPending } = useSwitchChain();

  const isOnSupportedChain = SUPPORTED_CHAIN_IDS.includes(
    chainId as (typeof SUPPORTED_CHAIN_IDS)[number],
  );

  return (
    <section className="wallet-card">
      <div className="wallet-card__header">
        <div>
          <p className="eyebrow">Wallet</p>
          <h2>RainbowKit</h2>
        </div>
        <ConnectButton showBalance={false} chainStatus="icon" accountStatus="address" />
      </div>

      <p className="muted">
        Connect MetaMask, Coinbase Wallet, WalletConnect, and more. Supported networks: Hardhat
        Local and BSC Testnet.
      </p>

      {isConnected && !isOnSupportedChain ? (
        <div className="notice">
          <p>
            Switch to Hardhat Local (chain {HARDHAT_LOCAL_CHAIN_ID}) or BSC Testnet (chain{" "}
            {BSC_TESTNET_CHAIN_ID}).
          </p>
          <div className="button-row">
            <button
              type="button"
              className="button button--secondary"
              disabled={isPending}
              onClick={() => switchChain({ chainId: hardhatLocal.id })}
            >
              {isPending ? "Switching…" : "Hardhat Local"}
            </button>
            <button
              type="button"
              className="button button--secondary"
              disabled={isPending}
              onClick={() => switchChain({ chainId: bscTestnet.id })}
            >
              {isPending ? "Switching…" : "BSC Testnet"}
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}
