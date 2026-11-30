'use client';

import { currencies } from '@/lib/currency';
import { chooseCurrency, useCurrency } from '@/lib/currencyStore';
import styles from './CurrencyToggle.module.css';

export function CurrencyToggle() {
  const selected = useCurrency();

  return (
    <fieldset className={styles.group}>
      <legend className={styles.legend}>Show prices in</legend>
      <div className={styles.options}>
        {currencies.map((currency) => (
          <label key={currency} className={styles.option}>
            <input
              className={styles.input}
              type="radio"
              name="currency"
              value={currency}
              checked={currency === selected}
              onChange={() => chooseCurrency(currency)}
              // Stops the browser restoring an old selection on reload.
              autoComplete="off"
            />
            {currency}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
