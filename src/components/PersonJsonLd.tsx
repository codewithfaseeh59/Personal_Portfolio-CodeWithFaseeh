import { personSchema } from '@/lib/structuredData';

export function PersonJsonLd() {
  return (
    <script
      type="application/ld+json"
      // Escaping "<" keeps the data from ever closing the script element.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(personSchema).replace(/</g, '\\u003c'),
      }}
    />
  );
}
