import { FormEvent, useState } from "react";
import { shortenAddress } from "../utils/ethereum";

interface ContractPanelProps {
  contractAddress: string;
  x: string | null;
  lastUpdatedBy: string | null;
  isLoading: boolean;
  isWriting: boolean;
  isWalletConnected: boolean;
  error: string | null;
  onContractAddressChange: (address: string) => void;
  onRefresh: () => void;
  onSetX: (value: string) => Promise<void>;
  onIncrement: () => Promise<void>;
  onReset: () => Promise<void>;
  onClearError: () => void;
}

/** Read / write controls for the deployed SimpleStorage contract. */
export function ContractPanel({
  contractAddress,
  x,
  lastUpdatedBy,
  isLoading,
  isWriting,
  isWalletConnected,
  error,
  onContractAddressChange,
  onRefresh,
  onSetX,
  onIncrement,
  onReset,
  onClearError,
}: ContractPanelProps) {
  const [newValue, setNewValue] = useState("100");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await onSetX(newValue);
  };

  const actionsDisabled = !isWalletConnected || !contractAddress || isWriting;

  return (
    <section className="contract-card">
      <div className="contract-card__header">
        <div>
          <p className="eyebrow">Contract</p>
          <h2>SimpleStorage</h2>
        </div>
        <button
          type="button"
          className="button button--ghost"
          onClick={() => void onRefresh()}
          disabled={!contractAddress || isLoading}
        >
          {isLoading ? "Refreshing…" : "Refresh"}
        </button>
      </div>

      <label className="field">
        <span className="label">Contract address</span>
        <input
          type="text"
          placeholder="0x…"
          value={contractAddress}
          onChange={(event) => onContractAddressChange(event.target.value)}
        />
      </label>

      <div className="stats-grid">
        <article className="stat">
          <span className="label">Current x</span>
          <strong className="stat__value">{isLoading ? "…" : (x ?? "—")}</strong>
        </article>
        <article className="stat">
          <span className="label">Last updated by</span>
          <strong>{lastUpdatedBy ? shortenAddress(lastUpdatedBy) : "—"}</strong>
        </article>
      </div>

      <form className="action-form" onSubmit={(event) => void handleSubmit(event)}>
        <label className="field">
          <span className="label">Set new value</span>
          <input
            type="number"
            min="0"
            value={newValue}
            onChange={(event) => setNewValue(event.target.value)}
            disabled={actionsDisabled}
          />
        </label>
        <button type="submit" className="button button--primary" disabled={actionsDisabled}>
          {isWriting ? "Sending…" : "setX"}
        </button>
      </form>

      <div className="button-row">
        <button
          type="button"
          className="button button--secondary"
          disabled={actionsDisabled}
          onClick={() => void onIncrement()}
        >
          increment
        </button>
        <button
          type="button"
          className="button button--danger"
          disabled={actionsDisabled}
          onClick={() => void onReset()}
        >
          reset
        </button>
      </div>

      {error ? (
        <div className="alert" role="alert">
          <p>{error}</p>
          <button type="button" className="button button--ghost" onClick={onClearError}>
            Dismiss
          </button>
        </div>
      ) : null}
    </section>
  );
}
