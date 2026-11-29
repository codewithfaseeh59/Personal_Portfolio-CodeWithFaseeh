import Image from 'next/image';
import Link from 'next/link';
import { caseStudy } from '@/data/caseStudy';
import { routes } from '@/data/site';
import { externalLinkProps } from '@/lib/links';
import { ButtonLink } from './ButtonLink';
import styles from './CaseStudy.module.css';

function BackLink() {
  return (
    <Link className={styles.back} href={routes.home}>
      <span aria-hidden="true">← </span>
      Back to home
    </Link>
  );
}

export function CaseStudy() {
  const { title, summary, image, liveUrl, repoUrl, sections } = caseStudy;

  return (
    <article className={`container ${styles.page}`} aria-labelledby="case-study-title">
      <header>
        <BackLink />
        <p className={styles.label}>Case study</p>
        <h1 id="case-study-title">{title}</h1>
        <p className={styles.summary}>{summary}</p>
        <div className={styles.actions}>
          <ButtonLink href={liveUrl} {...externalLinkProps}>
            Live editor
            <span className="visually-hidden"> (opens in a new tab)</span>
          </ButtonLink>
          <ButtonLink variant="outline" href={repoUrl} {...externalLinkProps}>
            GitHub repository
            <span className="visually-hidden"> (opens in a new tab)</span>
          </ButtonLink>
        </div>
      </header>
      <Image
        className={styles.image}
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes="(min-width: 1200px) 70rem, 92vw"
        preload
        fetchPriority="high"
      />
      {sections.map((section) => (
        <section
          key={section.id}
          className={styles.section}
          aria-labelledby={`${section.id}-title`}
        >
          <h2 id={`${section.id}-title`} className={styles.heading}>
            {section.title}
          </h2>
          <div className={styles.text}>
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.items && (
              <ul>
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {section.link && (
              <p>
                <a href={section.link.url} {...externalLinkProps}>
                  {section.link.label}
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </p>
            )}
          </div>
        </section>
      ))}
      <BackLink />
    </article>
  );
}
