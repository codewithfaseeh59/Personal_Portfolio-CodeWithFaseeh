/**
 * Copies text to the clipboard.
 *
 * @returns false when the clipboard is unavailable or refuses, instead of
 * throwing.
 */
export async function copyText(text: string): Promise<boolean> {
  try {
    // Missing on insecure origins and in some older or locked-down browsers.
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
