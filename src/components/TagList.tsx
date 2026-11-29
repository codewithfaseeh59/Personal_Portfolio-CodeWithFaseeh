import styles from './TagList.module.css';

export function TagList({ tags }: { tags: readonly string[] }) {
  return (
    <ul className={styles.list} aria-label="Built with">
      {tags.map((tag) => (
        <li key={tag} className={styles.tag}>
          {tag}
        </li>
      ))}
    </ul>
  );
}
