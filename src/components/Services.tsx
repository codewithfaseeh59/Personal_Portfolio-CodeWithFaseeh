import { services } from '@/data/services';
import { Animate } from './Animate';
import { Section } from './Section';
import styles from './Services.module.css';

export function Services() {
  return (
    <Section id="services" label="Services" title="What I can build for you">
      <Animate effect="reveal">
        <ul className={styles.list}>
          {services.map((service) => (
            <li key={service.title} className={styles.item} data-reveal>
              <h3 className={styles.title}>{service.title}</h3>
              <p className={styles.description}>{service.description}</p>
            </li>
          ))}
        </ul>
      </Animate>
    </Section>
  );
}
