import type { ComponentPropsWithoutRef } from 'react';
import styles from './ButtonLink.module.css';

interface ButtonLinkProps extends ComponentPropsWithoutRef<'a'> {
  variant?: 'solid' | 'outline';
}

export function ButtonLink({ variant = 'solid', className, ...props }: ButtonLinkProps) {
  const classes = [styles.button, styles[variant], className].filter(Boolean).join(' ');

  return <a {...props} className={classes} />;
}
