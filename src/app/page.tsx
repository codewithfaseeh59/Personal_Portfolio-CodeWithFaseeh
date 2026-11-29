import { About } from '@/components/About';
import { Experiments } from '@/components/Experiments';
import { FeaturedWork } from '@/components/FeaturedWork';
import { Hero } from '@/components/Hero';
import { MoreProjects } from '@/components/MoreProjects';
import { PlaceholderSection } from '@/components/PlaceholderSection';
import { Services } from '@/components/Services';
import { Skills } from '@/components/Skills';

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
      <PlaceholderSection id="contact" title="Contact" />
    </>
  );
}
