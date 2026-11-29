import { caseStudy } from '@/data/caseStudy';
import { site } from '@/data/site';
import { shareImage, shareImageSize } from '@/lib/brandImages';

export const alt = `${caseStudy.title} case study by ${site.name}`;
export const size = shareImageSize;
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return shareImage(`${caseStudy.title} case study`, site.name);
}
