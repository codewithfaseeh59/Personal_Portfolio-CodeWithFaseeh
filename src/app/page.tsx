import { About } from '@/components/About';
import { Contact } from '@/components/Contact';
import { Experiments } from '@/components/Experiments';
import { FeaturedWork } from '@/components/FeaturedWork';
import { Hero } from '@/components/Hero';
import { MoreProjects } from '@/components/MoreProjects';
import { PersonJsonLd } from '@/components/PersonJsonLd';
import { Services } from '@/components/Services';
import { Skills } from '@/components/Skills';
import { routes, site } from '@/data/site';
import { pageMetadata } from '@/lib/metadata';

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
      <Services />
      <Contact />
      <PersonJsonLd />
    </>
  );
}
