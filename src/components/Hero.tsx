import { site } from '@/data/site';
import { Animate } from './Animate';
import { ButtonLink } from './ButtonLink';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <section aria-labelledby="hero-title">
      <Animate effect="hero" className={styles.hero}>
        <div className={styles.ambient} aria-hidden="true" />
        <div className={styles.line} data-hero-line aria-hidden="true" />
        <div className={`container ${styles.content}`} data-hero-content>
          <p className={styles.name}>{site.name}</p>
          <div className={styles.headline}>
            <div className={styles.glow} data-hero-glow aria-hidden="true" />
            <h1 id="hero-title" className={styles.title}>
              Frontend developer building fast,{' '}
              {/* Kept on one line so it never breaks at the hyphen. */}
              <span className={styles.highlight}>animation-heavy</span> websites and web
              tools.
            </h1>
          </div>
          <p className={styles.subline}>
            React, Next.js and TypeScript. Creator of ScrollStudio. Open to remote work.
          </p>
          <div className={styles.actions}>
            <ButtonLink href="#work">See my work</ButtonLink>
            <ButtonLink href="#contact" variant="outline">
              Get in touch
            </ButtonLink>
          </div>
        </div>
        <div className={styles.cue} data-hero-cue aria-hidden="true">
          <span className={styles.cueLabel}>Scroll</span>
          <span className={styles.cueTrack} />
        </div>
      </Animate>
    </section>
  );
}
