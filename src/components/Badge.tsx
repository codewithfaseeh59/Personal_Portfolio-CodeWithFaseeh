import type { ProjectBadge } from '@/types/project';
import styles from './Badge.module.css';

export function Badge({ label }: { label: ProjectBadge }) {
  return <p className={styles.badge}>{label}</p>;
}
