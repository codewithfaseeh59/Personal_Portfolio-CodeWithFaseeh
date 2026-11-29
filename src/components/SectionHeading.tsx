import styles from './SectionHeading.module.css';

interface SectionHeadingProps {
  /** Id of the heading, for the section's `aria-labelledby`. */
  id: string;
  label: string;
  title: string;
}

export function SectionHeading({ id, label, title }: SectionHeadingProps) {
  return (
    <>
      <p className={styles.label}>{label}</p>
      <h2 id={id}>{title}</h2>
    </>
  );
}
