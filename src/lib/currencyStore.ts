import { useSyncExternalStore } from 'react';
import { defaultCurrency, isCurrency, type Currency } from './currency';

const STORAGE_KEY = 'currency';
const listeners = new Set<() => void>();

/** The visitor's choice during this visit, which works without storage. */
let chosen: Currency | undefined;

function storedCurrency(): Currency | undefined {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return isCurrency(value) ? value : undefined;
  } catch {
    // Storage can be blocked, for example by privacy settings.
    return undefined;
  }
}

/** The visitor's own choice, otherwise the default for their time zone. */
export function readCurrency(): Currency {
  return (
    chosen ??
    storedCurrency() ??
    defaultCurrency(Intl.DateTimeFormat().resolvedOptions().timeZone)
  );
}

export function chooseCurrency(currency: Currency): void {
  chosen = currency;

  try {
    window.localStorage.setItem(STORAGE_KEY, currency);
  } catch {
    // The choice then lasts until the page is closed.
  }

  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/**
 * The currency to show. The server and the first browser render use USD, so the
 * markup matches; the visitor's currency follows straight after.
 */
export function useCurrency(): Currency {
  return useSyncExternalStore(subscribe, readCurrency, () => 'USD');
}
