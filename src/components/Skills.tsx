import { skillGroups } from '@/data/skills';
import { Animate } from './Animate';
import { Section } from './Section';
import { TagList } from './TagList';
import styles from './Skills.module.css';

export function Skills() {
  return (
    <Section id="skills" label="Toolbox" title="Skills">
      <Animate effect="reveal" className={styles.groups}>
        {skillGroups.map((group) => (
          <div key={group.title} className={styles.group} data-reveal>
            <h3 className={styles.title}>{group.title}</h3>
            <TagList tags={group.skills} label={`${group.title} skills`} />
          </div>
        ))}
      </Animate>
    </Section>
  );
}
