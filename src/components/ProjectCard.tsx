import Image from 'next/image';
import Link from 'next/link';
import { externalLinkProps } from '@/lib/links';
import type { Project } from '@/types/project';
import { Badge } from './Badge';
import { ButtonLink, buttonClass } from './ButtonLink';
import { TagList } from './TagList';
import styles from './ProjectCard.module.css';

export function ProjectCard({ project }: { project: Project }) {
  const { slug, title, description, tags, image, liveUrl, repoUrl, badge } = project;
  const { caseStudyPath } = project;
  const titleId = `project-${slug}`;

  return (
    <article className={styles.card} aria-labelledby={titleId}>
      <div className={styles.media}>
        <Image
          className={styles.image}
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="(min-width: 1200px) 35rem, (min-width: 1024px) 46vw, 92vw"
        />
      </div>
      <div className={styles.body}>
        <div className={styles.heading}>
          <h3 id={titleId} className={styles.title}>
            {title}
          </h3>
          {badge && <Badge label={badge} />}
        </div>
        <p className={styles.description}>{description}</p>
        <TagList tags={tags} />
        <div className={styles.links}>
          <ButtonLink href={liveUrl} {...externalLinkProps}>
            Live
            <span className="visually-hidden"> site of {title} (opens in a new tab)</span>
          </ButtonLink>
          <ButtonLink variant="outline" href={repoUrl} {...externalLinkProps}>
            GitHub
            <span className="visually-hidden">
              {' '}
              repository of {title} (opens in a new tab)
            </span>
          </ButtonLink>
          {caseStudyPath && (
            <Link className={buttonClass('outline')} href={caseStudyPath}>
              Case study
              <span className="visually-hidden"> of {title}</span>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
