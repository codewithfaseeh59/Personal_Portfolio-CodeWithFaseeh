'use client';

import { formatPrice, type Prices } from '@/lib/currency';
import { useCurrency } from '@/lib/currencyStore';

export function Price({ price }: { price: Prices }) {
  const currency = useCurrency();

  return <>Starting from {formatPrice(price[currency], currency)}</>;
}
