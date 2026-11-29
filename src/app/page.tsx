import { About } from '@/components/About';
import { FeaturedWork } from '@/components/FeaturedWork';
import { Hero } from '@/components/Hero';
import { PlaceholderSection } from '@/components/PlaceholderSection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedWork />
      <PlaceholderSection id="experiments" title="Experiments" />
      <About />
      <PlaceholderSection id="contact" title="Contact" />
    </>
  );
}
