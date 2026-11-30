import { contact } from '@/data/contact';

/** An email link with the package name already in the subject line. */
export function quoteLink(packageName: string): string {
  const subject = encodeURIComponent(`Quote request: ${packageName}`);

  return `mailto:${contact.email}?subject=${subject}`;
}
