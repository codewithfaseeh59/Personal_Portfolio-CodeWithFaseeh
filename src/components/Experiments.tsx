import { experiments } from '@/data/experiments';
import { sectionLabel } from '@/lib/sections';
import { Section } from './Section';
import { TileGrid } from './TileGrid';

export function Experiments() {
  return (
    <Section id="experiments" label={sectionLabel('experiments')} title="Experiments">
      <TileGrid items={experiments} />
    </Section>
  );
}
