import type { ComponentProps } from 'react';
import { Animate } from './Animate';
import { LinkTile } from './LinkTile';
import styles from './TileGrid.module.css';

/** Link tiles in one column on phones and two from tablet width. */
export function TileGrid({
  items,
}: {
  items: readonly ComponentProps<typeof LinkTile>[];
}) {
  return (
    <Animate effect="reveal">
      <ul className={styles.grid}>
        {items.map((item) => (
          <li key={item.url} data-reveal>
            <LinkTile {...item} />
          </li>
        ))}
      </ul>
    </Animate>
  );
}
