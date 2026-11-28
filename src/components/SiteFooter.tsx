import { site } from '@/data/site';
import styles from './SiteFooter.module.css';

export function SiteFooter() {
  // Evaluated when the site is built, so each deploy picks up the current year.
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <p className={styles.text}>
          © {year} {site.name}
        </p>
      </div>
    </footer>
  );
}
