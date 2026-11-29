import { moreProjects } from '@/data/moreProjects';
import { Section } from './Section';
import { TileGrid } from './TileGrid';

export function MoreProjects() {
  return (
    <Section id="more-projects" label="Archive" title="More projects">
      <TileGrid items={moreProjects} />
    </Section>
  );
}
