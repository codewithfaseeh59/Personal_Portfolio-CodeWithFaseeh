import { CaseStudy } from '@/components/CaseStudy';
import { caseStudy } from '@/data/caseStudy';
import { routes, site } from '@/data/site';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: `${caseStudy.title} case study | ${site.name}`,
  description: `How ${caseStudy.title}, a visual editor for scroll animations, is built and tested, and its known limits.`,
  path: routes.scrollStudio,
});

export default function ScrollStudioPage() {
  return <CaseStudy />;
}
