import Image from 'next/image';
import { aboutFacts } from '@/data/about';
import { sectionLabel } from '@/lib/sections';
import { Animate } from './Animate';
import { SectionHeading } from './SectionHeading';
import styles from './About.module.css';

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <Animate effect="reveal" className={styles.layout}>
          <div className={styles.portrait} data-reveal>
            <Image
              src="/images/portrait.webp"
              alt="Portrait of Amir Faseeh Ur Rahman Khan"
              width={960}
              height={960}
              sizes="(min-width: 1024px) 24rem, (min-width: 768px) 16rem, 11rem"
            />
          </div>
          <div className={styles.body}>
            <div data-reveal>
              <SectionHeading id="about" label={sectionLabel('about')} title="About me" />
            </div>
            <div className={styles.text} data-reveal>
              <p>
                I’m a frontend developer from Peshawar, building with React, Next.js and
                TypeScript. I’m also in the final year of a Civil Engineering degree.
              </p>
              <p>
                I care about clean code, accessibility and small, tested changes. I use
                Claude Code as a pair programmer, and I review and test every change
                myself.
              </p>
              <p>
                In July and August 2025 I was a cybersecurity intern at Digital
                Empowerment Network (DEN), Islamabad. Now I’m looking for remote frontend
                work.
              </p>
            </div>
            <ul className={styles.facts} aria-label="Quick facts" data-reveal>
              {aboutFacts.map((fact) => (
                <li key={fact} className={styles.fact}>
                  {fact}
                </li>
              ))}
            </ul>
          </div>
        </Animate>
      </div>
    </section>
  );
}
