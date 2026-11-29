import { externalLinkProps } from '@/lib/links';
import type { ProjectBadge } from '@/types/project';
import { Badge } from './Badge';
import { TagList } from './TagList';
import styles from './LinkTile.module.css';

interface LinkTileProps {
  title: string;
  url: string;
  description?: string;
  tags?: readonly string[];
  badge?: ProjectBadge;
}

/** A small card that is clickable as a whole, through the link in its title. */
export function LinkTile({ title, url, description, tags, badge }: LinkTileProps) {
  return (
    <article className={styles.tile}>
      <div className={styles.heading}>
        <h3 className={styles.title}>
          <a className={styles.link} href={url} {...externalLinkProps}>
            {title}
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </h3>
        <span className={styles.arrow} aria-hidden="true">
          ↗
        </span>
      </div>
      {badge && <Badge label={badge} />}
      {description && <p className={styles.description}>{description}</p>}
      {tags && <TagList tags={tags} />}
    </article>
  );
}
