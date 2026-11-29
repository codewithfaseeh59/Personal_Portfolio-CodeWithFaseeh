import { afterEach, describe, expect, it, vi } from 'vitest';
import { contact } from '@/data/contact';
import { copyText } from '@/lib/clipboard';

describe('contact details', () => {
  it('has a real email address', () => {
    expect(contact.email).toMatch(/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/);
    expect(contact.email).not.toMatch(/@example\./);
  });

  it('gives the location', () => {
    expect(contact.location).toBe('Pakistan');
  });

  it('links to GitHub and LinkedIn', () => {
    expect(contact.profiles.map((profile) => profile.label)).toEqual([
      'GitHub',
      'LinkedIn',
    ]);
  });
});

describe('copying text', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('writes to the clipboard', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal('navigator', { clipboard: { writeText } });

    await expect(copyText('hello')).resolves.toBe(true);
    expect(writeText).toHaveBeenCalledWith('hello');
  });

  it('reports failure without a clipboard', async () => {
    vi.stubGlobal('navigator', {});

    await expect(copyText('hello')).resolves.toBe(false);
  });

  it('reports failure when the clipboard refuses', async () => {
    const writeText = vi.fn().mockRejectedValue(new Error('denied'));
    vi.stubGlobal('navigator', { clipboard: { writeText } });

    await expect(copyText('hello')).resolves.toBe(false);
  });
});
