import { navLinks, site } from '@/data/site';
import styles from './page.module.css';

// Placeholder shell: each section is replaced with its real content in later steps.
export default function HomePage() {
  return (
    <div className="container">
      <section className={styles.section}>
        <h1>{site.name}</h1>
      </section>
      {navLinks.map(({ id, label }) => (
        <section
          key={id}
          id={id}
          className={styles.section}
          aria-labelledby={`${id}-title`}
        >
          <h2 id={`${id}-title`}>{label}</h2>
        </section>
      ))}
    </div>
  );
}
