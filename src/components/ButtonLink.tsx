import type { ComponentPropsWithoutRef } from 'react';
import styles from './ButtonLink.module.css';

export function ButtonLink({ className, ...props }: ComponentPropsWithoutRef<'a'>) {
  return (
    <a {...props} className={[styles.button, className].filter(Boolean).join(' ')} />
  );
}
