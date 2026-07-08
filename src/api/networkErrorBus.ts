import type { ApiClientError } from '@/shared/types';

type NetworkErrorListener = (error: ApiClientError) => void;

const listeners = new Set<NetworkErrorListener>();

let lastEmittedAt = 0;
const THROTTLE_MS = 4000;

export function subscribeToNetworkErrors(
  listener: NetworkErrorListener,
): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function emitNetworkError(error: ApiClientError): void {
  const now = Date.now();

  if (now - lastEmittedAt < THROTTLE_MS) {
    return;
  }

  lastEmittedAt = now;
  listeners.forEach((listener) => listener(error));
}
