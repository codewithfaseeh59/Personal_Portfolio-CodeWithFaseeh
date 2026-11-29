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
    if (ref.current) return effects[effect](ref.current);
  }, [effect]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
