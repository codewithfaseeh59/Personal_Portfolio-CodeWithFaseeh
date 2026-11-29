import styles from './PlaceholderSection.module.css';

/** Temporary stand-in for a section that arrives in a later step. */
export function PlaceholderSection({ id, title }: { id: string; title: string }) {
  return (
    <section
      id={id}
      className={`section ${styles.placeholder}`}
      aria-labelledby={`${id}-title`}
    >
      <div className="container">
        <h2 id={`${id}-title`}>{title}</h2>
      </div>
    </section>
  );
}
