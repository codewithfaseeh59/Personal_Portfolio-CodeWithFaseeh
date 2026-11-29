import { site } from '@/data/site';
import { shareImage, shareImageSize } from '@/lib/brandImages';

export const alt = `${site.name}, ${site.jobTitle}`;
export const size = shareImageSize;
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return shareImage(site.name, `${site.jobTitle} · React, Next.js, TypeScript`);
}
