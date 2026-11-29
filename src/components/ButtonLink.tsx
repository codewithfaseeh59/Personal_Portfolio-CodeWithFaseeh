import type { ComponentPropsWithoutRef } from 'react';
import styles from './ButtonLink.module.css';

type ButtonVariant = 'solid' | 'outline';

interface ButtonLinkProps extends ComponentPropsWithoutRef<'a'> {
  variant?: ButtonVariant;
}

/** Class names that give any element the button look. */
export function buttonClass(variant: ButtonVariant = 'solid', className?: string) {
  return [styles.button, styles[variant], className].filter(Boolean).join(' ');
}

export function ButtonLink({ variant, className, ...props }: ButtonLinkProps) {
  return <a {...props} className={buttonClass(variant, className)} />;
}
