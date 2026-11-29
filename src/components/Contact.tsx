import { contact } from '@/data/contact';
import { externalLinkProps } from '@/lib/links';
import { sectionLabel } from '@/lib/sections';
import { Animate } from './Animate';
import { ButtonLink } from './ButtonLink';
import { CopyButton } from './CopyButton';
import { Section } from './Section';
import styles from './Contact.module.css';

export function Contact() {
  return (
    <Section id="contact" label={sectionLabel('contact')} title="Get in touch">
      <Animate effect="reveal" className={styles.body}>
        <p className={styles.availability} data-reveal>
          Based in {contact.location}. {contact.availability}.
        </p>
        <p className={styles.email} data-reveal>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </p>
        <div data-reveal>
          <CopyButton text={contact.email} label="Copy email" />
        </div>
        <ul className={styles.profiles} aria-label="Profiles" data-reveal>
          {contact.profiles.map((profile) => (
            <li key={profile.label}>
              <ButtonLink variant="outline" href={profile.url} {...externalLinkProps}>
                {profile.label}
                <span className="visually-hidden"> profile (opens in a new tab)</span>
              </ButtonLink>
            </li>
          ))}
        </ul>
      </Animate>
    </Section>
  );
}
