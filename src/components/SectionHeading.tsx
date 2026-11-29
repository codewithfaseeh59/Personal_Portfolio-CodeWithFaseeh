import styles from './SectionHeading.module.css';

interface SectionHeadingProps {
  /** The section's id. The heading gets `<id>-title`, for `aria-labelledby`. */
  id: string;
  label: string;
  title: string;
}

export function SectionHeading({ id, label, title }: SectionHeadingProps) {
  return (
    <>
      <p className={styles.label}>{label}</p>
      <h2 id={`${id}-title`}>{title}</h2>
    </>
  );
}
