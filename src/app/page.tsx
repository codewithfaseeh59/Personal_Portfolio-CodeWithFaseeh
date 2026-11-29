import { About } from '@/components/About';
import { Hero } from '@/components/Hero';
import { PlaceholderSection } from '@/components/PlaceholderSection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <PlaceholderSection id="work" title="Work" />
      <PlaceholderSection id="experiments" title="Experiments" />
      <About />
      <PlaceholderSection id="contact" title="Contact" />
    </>
  );
}
