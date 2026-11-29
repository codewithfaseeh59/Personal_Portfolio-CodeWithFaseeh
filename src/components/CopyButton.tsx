'use client';

import { useEffect, useState } from 'react';
import { copyText } from '@/lib/clipboard';
import { buttonClass } from './ButtonLink';
import styles from './CopyButton.module.css';

const messages = {
  idle: '',
  copied: 'Copied',
  failed: 'Could not copy. Please select the address and copy it.',
};

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [status, setStatus] = useState<keyof typeof messages>('idle');

  // The confirmation clears itself; a failure message stays so it can be read.
  useEffect(() => {
    if (status !== 'copied') return;

    const timer = setTimeout(() => setStatus('idle'), 2500);
    return () => clearTimeout(timer);
  }, [status]);

  async function handleClick() {
    setStatus((await copyText(text)) ? 'copied' : 'failed');
  }

  return (
    <div className={styles.wrapper}>
      <button type="button" className={buttonClass()} onClick={handleClick}>
        {label}
      </button>
      {/* Always rendered, so screen readers announce the text when it changes. */}
      <p className={styles.status} role="status">
        {messages[status]}
      </p>
    </div>
  );
}
