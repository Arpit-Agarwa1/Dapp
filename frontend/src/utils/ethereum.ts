/** Shortens a hex address for display. */
export function shortenAddress(address: string): string {
  return `${address.slice(0, 6)}…${address.slice(-4)}`;
}

/** Parses unknown RPC / wallet errors into readable messages. */
export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  if (typeof error === "object" && error !== null && "shortMessage" in error) {
    return String((error as { shortMessage: string }).shortMessage);
  }

  return "Something went wrong. Please try again.";
}
