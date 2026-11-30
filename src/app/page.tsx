import { About } from '@/components/About';
import { Contact } from '@/components/Contact';
import { Experiments } from '@/components/Experiments';
import { FeaturedWork } from '@/components/FeaturedWork';
import { Hero } from '@/components/Hero';
import { JsonLd } from '@/components/JsonLd';
import { MoreProjects } from '@/components/MoreProjects';
import { Skills } from '@/components/Skills';
import { WorkWithMe } from '@/components/WorkWithMe';
import { routes, site } from '@/data/site';
import { pageMetadata } from '@/lib/metadata';
import { personSchema } from '@/lib/structuredData';

export const metadata = pageMetadata({
  title: site.title,
  description: site.description,
  path: routes.home,
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedWork />
      <Experiments />
      <MoreProjects />
      <About />
      <Skills />
      <WorkWithMe />
      <Contact />
      <JsonLd data={personSchema} />
    </>
  );
}
