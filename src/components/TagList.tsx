import styles from './TagList.module.css';

interface TagListProps {
  tags: readonly string[];
  /** Names the list for screen readers. */
  label?: string;
}

export function TagList({ tags, label = 'Built with' }: TagListProps) {
  return (
    <ul className={styles.list} aria-label={label}>
      {tags.map((tag) => (
        <li key={tag} className={styles.tag}>
          {tag}
        </li>
      ))}
    </ul>
  );
}
