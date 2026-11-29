import type { SectionId } from '@/data/site';
import { sectionLabel } from '@/lib/sections';
import styles from './SectionHeading.module.css';

interface SectionHeadingProps {
  section: SectionId;
  title: string;
}

/** The heading gets the id `<section>-title`, for `aria-labelledby`. */
export function SectionHeading({ section, title }: SectionHeadingProps) {
  return (
    <>
      <p className={styles.label}>{sectionLabel(section)}</p>
      <h2 id={`${section}-title`}>{title}</h2>
    </>
  );
}
