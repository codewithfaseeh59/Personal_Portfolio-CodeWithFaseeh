import { contact } from '@/data/contact';
import { site } from '@/data/site';

/** schema.org description of the person this site is about. */
export const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  url: site.url,
  jobTitle: site.jobTitle,
  address: { '@type': 'PostalAddress', addressCountry: contact.countryCode },
  sameAs: contact.profiles.map((profile) => profile.url),
};
