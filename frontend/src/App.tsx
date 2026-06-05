import { useAccount } from "wagmi";
import { ContractPanel } from "./components/ContractPanel";
import { EventLog } from "./components/EventLog";
import { SetupGuide } from "./components/SetupGuide";
import { WalletConnect } from "./components/WalletConnect";
import { useSimpleStorage } from "./hooks/useSimpleStorage";

export default function App() {
  const { isConnected } = useAccount();
  const storage = useSimpleStorage();

  return (
    <div className="app">
      <header className="hero">
        <p className="eyebrow">USquare Learning</p>
        <h1>SimpleStorage dApp</h1>
        <p className="hero__subtitle">
          Connect your wallet with RainbowKit, paste your deployed contract address, then read
          and write <code>x</code> on Hardhat Local or BSC Testnet.
        </p>
      </header>

      <main className="layout">
        <WalletConnect />

        <ContractPanel
          contractAddress={storage.contractAddress}
          x={storage.x}
          lastUpdatedBy={storage.lastUpdatedBy}
          isLoading={storage.isLoading}
          isWriting={storage.isWriting}
          isWalletConnected={isConnected}
          error={storage.error}
          onContractAddressChange={storage.setContractAddress}
          onRefresh={storage.refresh}
          onSetX={storage.setX}
          onIncrement={storage.increment}
          onReset={storage.reset}
          onClearError={storage.clearError}
        />

        <EventLog events={storage.events} />
        <SetupGuide />
      </main>

      <footer className="footer">
        <button type="button" className="button button--ghost" onClick={storage.clearError}>
          Clear errors
        </button>
      </footer>
    </div>
  );
}
