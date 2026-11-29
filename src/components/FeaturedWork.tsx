import { featuredProjects } from '@/data/projects';
import { sectionLabel } from '@/lib/sections';
import { Animate } from './Animate';
import { ProjectCard } from './ProjectCard';
import { Section } from './Section';
import styles from './FeaturedWork.module.css';

export function FeaturedWork() {
  return (
    <Section id="work" label={sectionLabel('work')} title="Featured work">
      <ul className={styles.grid}>
        {featuredProjects.map((project) => (
          <li key={project.slug}>
            <Animate effect="reveal" className={styles.item}>
              <ProjectCard project={project} />
            </Animate>
          </li>
        ))}
      </ul>
    </Section>
  );
}
