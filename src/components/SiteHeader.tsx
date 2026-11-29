import { navLinks, site } from '@/data/site';
import { ButtonLink } from './ButtonLink';
import styles from './SiteHeader.module.css';

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        {/* Plain anchors: the browser and Lenis handle in-page scrolling. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a className={styles.logo} href="/#top">
          {site.shortName}
        </a>
        <nav className={styles.nav} aria-label="Main">
          <ul className={styles.list}>
            {navLinks.map(({ id, label }) => (
              <li key={id}>
                <a className={styles.link} href={`/#${id}`}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ButtonLink variant="outline" className={styles.cv} href={site.cvPath} download>
          Download CV
        </ButtonLink>
      </div>
    </header>
  );
}
