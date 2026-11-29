import { featuredProjects } from '@/data/projects';
import { Animate } from './Animate';
import { ProjectCard } from './ProjectCard';
import { SectionHeading } from './SectionHeading';
import styles from './FeaturedWork.module.css';

export function FeaturedWork() {
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="container">
        <Animate effect="reveal" className={styles.heading}>
          <SectionHeading section="work" title="Featured work" />
        </Animate>
        <ul className={styles.grid}>
          {featuredProjects.map((project) => (
            <li key={project.slug}>
              <Animate effect="reveal" className={styles.item}>
                <ProjectCard project={project} />
              </Animate>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
