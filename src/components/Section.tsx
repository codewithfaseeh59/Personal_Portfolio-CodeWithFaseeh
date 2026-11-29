import type { ReactNode } from 'react';
import { Animate } from './Animate';
import { SectionHeading } from './SectionHeading';
import styles from './Section.module.css';

interface SectionProps {
  id: string;
  label: string;
  title: string;
  children: ReactNode;
}

/** A page section: labelled heading followed by its content. */
export function Section({ id, label, title, children }: SectionProps) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <div className="container">
        <Animate effect="reveal" className={styles.heading}>
          <SectionHeading id={id} label={label} title={title} />
        </Animate>
        {children}
      </div>
    </section>
  );
}
