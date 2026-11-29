import { navLinks, type SectionId } from '@/data/site';

/** The numbered label above a section heading, for example "01 / Work". */
export function sectionLabel(id: SectionId): string {
  const index = navLinks.findIndex((link) => link.id === id);
  const number = String(index + 1).padStart(2, '0');

  return `${number} / ${navLinks[index]?.label}`;
}
