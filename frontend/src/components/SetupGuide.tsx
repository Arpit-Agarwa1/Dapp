/** Quick local-dev steps shown on the page for interns. */
export function SetupGuide() {
  return (
    <section className="guide-card">
      <p className="eyebrow">Setup</p>
      <h2>Run locally</h2>
      <ol>
        <li>
          Create <code>frontend/.env</code> from <code>.env.example</code> and add a free
          WalletConnect project ID.
        </li>
        <li>Terminal 1: <code>npm run node</code></li>
        <li>Terminal 2: <code>npm run deploy:local</code></li>
        <li>Copy the deployed address into the contract field above.</li>
        <li>
          Click the RainbowKit connect button and switch to Hardhat Local (chain 31337) or BSC
          Testnet (chain 97).
        </li>
        <li>Import a Hardhat test account private key into your wallet if needed.</li>
      </ol>

      <p className="eyebrow">BSC Testnet</p>
      <ol>
        <li>
          Fund your wallet with test BNB from a faucet (search &quot;BSC testnet faucet&quot;).
        </li>
        <li>
          Set <code>DEPLOYER_PRIVATE_KEY</code> in the project root <code>.env</code>.
        </li>
        <li>
          Deploy: <code>npm run deploy:bsc-testnet</code>
        </li>
        <li>Switch MetaMask to BSC Testnet and paste the new contract address.</li>
      </ol>
    </section>
  );
}
