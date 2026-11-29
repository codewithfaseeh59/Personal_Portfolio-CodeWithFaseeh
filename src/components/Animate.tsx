'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { animateHeroScroll, animateReveal } from '@/lib/motion';

const effects = {
  hero: animateHeroScroll,
  reveal: animateReveal,
};

interface AnimateProps {
  effect: keyof typeof effects;
  className?: string;
  children: ReactNode;
}

/** Wraps server-rendered content in one of the scroll effects. */
export function Animate({ effect, className, children }: AnimateProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // One task per effect, so setting them all up never blocks the page for long.
    let cleanUp: (() => void) | undefined;
    const timer = setTimeout(() => {
      cleanUp = effects[effect](element);
    });

    return () => {
      clearTimeout(timer);
      cleanUp?.();
    };
  }, [effect]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
