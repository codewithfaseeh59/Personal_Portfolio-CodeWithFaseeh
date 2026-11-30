import { faqs, packages, priceNote, processSteps, revisionsNote } from '@/data/offer';
import { sectionLabel } from '@/lib/sections';
import { faqSchema } from '@/lib/structuredData';
import { Animate } from './Animate';
import { CurrencyToggle } from './CurrencyToggle';
import { JsonLd } from './JsonLd';
import { PackageCard } from './PackageCard';
import { Section } from './Section';
import styles from './WorkWithMe.module.css';

export function WorkWithMe() {
  return (
    <Section id="work-with-me" label={sectionLabel('work-with-me')} title="Work with me">
      <h3 className="visually-hidden">Packages</h3>
      <Animate effect="reveal">
        <div data-reveal>
          <CurrencyToggle />
        </div>
        <ul className={styles.packages}>
          {packages.map((details) => (
            <li key={details.name} data-reveal>
              <PackageCard details={details} />
            </li>
          ))}
        </ul>
        <div className={styles.notes} data-reveal>
          <p>{priceNote}</p>
          <p>
            Need something different? <a href="#contact">Tell me what you need.</a>
          </p>
          <p>{revisionsNote}</p>
        </div>
      </Animate>

      <Animate effect="reveal" className={styles.block}>
        <h3 className={styles.heading}>How I work</h3>
        <ol className={styles.steps}>
          {processSteps.map((step) => (
            <li key={step} className={styles.step} data-reveal>
              {step}
            </li>
          ))}
        </ol>
      </Animate>

      <Animate effect="reveal" className={styles.block}>
        <h3 className={styles.heading}>Questions</h3>
        <ul className={styles.faqs}>
          {faqs.map(({ question, answer }) => (
            <li key={question} className={styles.faq} data-reveal>
              <h4 className={styles.question}>{question}</h4>
              <p className={styles.answer}>{answer}</p>
            </li>
          ))}
        </ul>
      </Animate>
      <JsonLd data={faqSchema} />
    </Section>
  );
}
