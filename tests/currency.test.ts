import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { defaultCurrency, formatPrice, isCurrency } from '@/lib/currency';

describe('price formatting', () => {
  it.each([
    [150, 'USD', 'USD 150'],
    [42_000, 'PKR', 'PKR 42,000'],
    [1_250_000, 'PKR', 'PKR 1,250,000'],
  ] as const)('formats %i %s', (amount, currency, text) => {
    expect(formatPrice(amount, currency)).toBe(text);
  });

  it('recognises only the two currencies', () => {
    expect(isCurrency('USD')).toBe(true);
    expect(isCurrency('PKR')).toBe(true);
    expect(isCurrency('EUR')).toBe(false);
    expect(isCurrency(null)).toBe(false);
  });
});

describe('default currency', () => {
  it('is PKR in the Karachi time zone', () => {
    expect(defaultCurrency('Asia/Karachi')).toBe('PKR');
  });

  it.each(['Europe/London', 'America/New_York', 'Asia/Kolkata', ''])(
    'is USD for "%s"',
    (timeZone) => {
      expect(defaultCurrency(timeZone)).toBe('USD');
    },
  );
});

describe('remembering the choice', () => {
  // A fresh module each time, so no choice carries over between tests.
  const loadStore = () => import('@/lib/currencyStore');

  function stubStorage(storage: Partial<Storage>) {
    vi.stubGlobal('window', { localStorage: storage });
  }

  beforeEach(() => vi.resetModules());
  afterEach(() => vi.unstubAllGlobals());

  it('prefers the stored choice over the time zone', async () => {
    stubStorage({ getItem: () => 'PKR' });
    const { readCurrency } = await loadStore();

    expect(readCurrency()).toBe('PKR');
  });

  it('stores a new choice', async () => {
    const setItem = vi.fn();
    stubStorage({ getItem: () => null, setItem });
    const { chooseCurrency, readCurrency } = await loadStore();

    chooseCurrency('PKR');

    expect(setItem).toHaveBeenCalledWith('currency', 'PKR');
    expect(readCurrency()).toBe('PKR');
  });

  it('keeps working when storage is blocked', async () => {
    const blocked = () => {
      throw new Error('blocked');
    };
    stubStorage({ getItem: blocked, setItem: blocked });
    const { chooseCurrency, readCurrency } = await loadStore();

    expect(() => readCurrency()).not.toThrow();
    chooseCurrency('PKR');
    expect(readCurrency()).toBe('PKR');
  });
});
