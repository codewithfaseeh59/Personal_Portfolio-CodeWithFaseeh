export const currencies = ['USD', 'PKR'] as const;

export type Currency = (typeof currencies)[number];

export type Prices = Readonly<Record<Currency, number>>;

export function isCurrency(value: unknown): value is Currency {
  return currencies.some((currency) => currency === value);
}

/** For example "PKR 42,000". The result is the same on server and browser. */
export function formatPrice(amount: number, currency: Currency): string {
  return `${currency} ${amount.toLocaleString('en-US')}`;
}

/** Rupees for visitors in Pakistan's time zone, dollars for everyone else. */
export function defaultCurrency(timeZone: string): Currency {
  return timeZone === 'Asia/Karachi' ? 'PKR' : 'USD';
}
