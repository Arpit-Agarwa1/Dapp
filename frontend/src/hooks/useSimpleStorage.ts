import { useCallback, useEffect, useState } from "react";
import { Address, getAddress, isAddress } from "viem";
import { useAccount, usePublicClient, useWalletClient } from "wagmi";
import { simpleStorageAbi } from "../abis/simpleStorageAbi";
import { getErrorMessage } from "../utils/ethereum";

const CONTRACT_ADDRESS_KEY = "simpleStorage.contractAddress";

export interface ValueChangedEvent {
  updater: string;
  oldValue: string;
  newValue: string;
  blockNumber: number;
  transactionHash: string;
}

export interface SimpleStorageState {
  contractAddress: string;
  setContractAddress: (address: string) => void;
  x: string | null;
  lastUpdatedBy: string | null;
  events: ValueChangedEvent[];
  isLoading: boolean;
  isWriting: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  setX: (value: string) => Promise<void>;
  increment: () => Promise<void>;
  reset: () => Promise<void>;
  clearError: () => void;
}

/** Reads and writes SimpleStorage through wagmi + viem. */
export function useSimpleStorage(): SimpleStorageState {
  const { address, isConnected } = useAccount();
  const publicClient = usePublicClient();
  const { data: walletClient } = useWalletClient();

  const [contractAddress, setContractAddressState] = useState(() => {
    return (
      localStorage.getItem(CONTRACT_ADDRESS_KEY) ??
      import.meta.env.VITE_CONTRACT_ADDRESS ??
      ""
    );
  });
  const [x, setXValue] = useState<string | null>(null);
  const [lastUpdatedBy, setLastUpdatedBy] = useState<string | null>(null);
  const [events, setEvents] = useState<ValueChangedEvent[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isWriting, setIsWriting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const setContractAddress = useCallback((nextAddress: string) => {
    const trimmed = nextAddress.trim();
    setContractAddressState(trimmed);
    localStorage.setItem(CONTRACT_ADDRESS_KEY, trimmed);
  }, []);

  const getValidatedAddress = useCallback((): Address | null => {
    if (!isAddress(contractAddress)) {
      return null;
    }

    return getAddress(contractAddress);
  }, [contractAddress]);

  const refresh = useCallback(async () => {
    const validatedAddress = getValidatedAddress();

    if (!publicClient || !validatedAddress) {
      setXValue(null);
      setLastUpdatedBy(null);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const [currentX, updater] = await Promise.all([
        publicClient.readContract({
          address: validatedAddress,
          abi: simpleStorageAbi,
          functionName: "getX",
        }),
        publicClient.readContract({
          address: validatedAddress,
          abi: simpleStorageAbi,
          functionName: "lastUpdatedBy",
        }),
      ]);

      setXValue(currentX.toString());
      setLastUpdatedBy(updater);
    } catch (readError) {
      setError(getErrorMessage(readError));
    } finally {
      setIsLoading(false);
    }
  }, [getValidatedAddress, publicClient]);

  const runWrite = useCallback(
    async (
      functionName: "setX" | "increment" | "reset",
      args: readonly [bigint] | readonly [] = [],
    ) => {
      const validatedAddress = getValidatedAddress();

      if (!isConnected || !address) {
        setError("Connect a wallet with RainbowKit before sending a transaction.");
        return;
      }

      if (!walletClient || !publicClient || !validatedAddress) {
        setError("Connect your wallet and enter a valid contract address.");
        return;
      }

      setIsWriting(true);
      setError(null);

      try {
        const hash = await walletClient.writeContract({
          address: validatedAddress,
          abi: simpleStorageAbi,
          functionName,
          args,
          account: address,
          chain: walletClient.chain,
        });

        await publicClient.waitForTransactionReceipt({ hash });
        await refresh();
      } catch (writeError) {
        setError(getErrorMessage(writeError));
      } finally {
        setIsWriting(false);
      }
    },
    [address, getValidatedAddress, isConnected, publicClient, refresh, walletClient],
  );

  const setX = useCallback(
    async (value: string) => {
      if (value.trim() === "") {
        setError("Enter a number before calling setX.");
        return;
      }

      await runWrite("setX", [BigInt(value)]);
    },
    [runWrite],
  );

  const increment = useCallback(async () => {
    await runWrite("increment");
  }, [runWrite]);

  const reset = useCallback(async () => {
    await runWrite("reset");
  }, [runWrite]);

  const clearError = useCallback(() => setError(null), []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  useEffect(() => {
    const validatedAddress = getValidatedAddress();

    if (!publicClient || !validatedAddress) {
      return;
    }

    const unwatch = publicClient.watchContractEvent({
      address: validatedAddress,
      abi: simpleStorageAbi,
      eventName: "ValueChanged",
      onLogs: (logs) => {
        const latestLog = logs[logs.length - 1];
        const updater = latestLog.args.updater;
        const oldValue = latestLog.args.oldValue;
        const newValue = latestLog.args.newValue;

        if (!updater || oldValue === undefined || newValue === undefined) {
          return;
        }

        const nextEvent: ValueChangedEvent = {
          updater,
          oldValue: oldValue.toString(),
          newValue: newValue.toString(),
          blockNumber: Number(latestLog.blockNumber),
          transactionHash: latestLog.transactionHash,
        };

        setEvents((current) => [nextEvent, ...current.slice(0, 19)]);
        setXValue(nextEvent.newValue);
        setLastUpdatedBy(updater);
      },
    });

    return () => {
      unwatch();
    };
  }, [getValidatedAddress, publicClient]);

  return {
    contractAddress,
    setContractAddress,
    x,
    lastUpdatedBy,
    events,
    isLoading,
    isWriting,
    error,
    refresh,
    setX,
    increment,
    reset,
    clearError,
  };
}
