import { ImageResponse } from 'next/og';

// Images drawn in code at build time, with the font bundled in next/og.
const background = '#0b0b0c';
const foreground = '#f2efe9';
const accent = '#f0a04b';

/** The square "F" mark used for the favicon and the app icon. */
export function iconImage(size: number): ImageResponse {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background,
        color: accent,
        fontSize: size * 0.75,
      }}
    >
      F
    </div>,
    { width: size, height: size },
  );
}

export const shareImageSize = { width: 1200, height: 630 };

/** The card shown when a page is shared. */
export function shareImage(title: string, subtitle: string): ImageResponse {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: 96,
        background,
        color: foreground,
      }}
    >
      <div style={{ width: 120, height: 8, marginBottom: 48, background: accent }} />
      <div style={{ fontSize: 72, lineHeight: 1.15 }}>{title}</div>
      <div style={{ marginTop: 32, fontSize: 40, color: accent }}>{subtitle}</div>
    </div>,
    shareImageSize,
  );
}
