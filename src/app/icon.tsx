import { iconImage } from '@/lib/brandImages';

export const size = { width: 48, height: 48 };
export const contentType = 'image/png';

export default function Icon() {
  return iconImage(size.width);
}
