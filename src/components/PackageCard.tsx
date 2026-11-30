import type { Package } from '@/data/offer';
import { quoteLink } from '@/lib/quote';
import { ButtonLink } from './ButtonLink';
import { Price } from './Price';
import styles from './PackageCard.module.css';

export function PackageCard({ details }: { details: Package }) {
  const { name, audience, includes, timeline, price } = details;

  return (
    <article className={styles.card}>
      <h4 className={styles.name}>{name}</h4>
      <p className={styles.audience}>{audience}</p>
      <ul className={styles.includes} aria-label="Includes">
        {includes.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <dl className={styles.terms}>
        <div>
          <dt>Typical timeline</dt>
          <dd>{timeline}</dd>
        </div>
        <div>
          <dt>Price</dt>
          <dd>
            <Price price={price} />
          </dd>
        </div>
      </dl>
      <ButtonLink href={quoteLink(name)}>
        Get a quote
        <span className="visually-hidden"> for {name} by email</span>
      </ButtonLink>
    </article>
  );
}
