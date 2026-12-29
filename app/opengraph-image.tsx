import { ImageResponse } from 'next/og';
import { site } from '../data/site';

export const alt = 'Muminatou Barrow, portfolio';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 80,
          background: '#3f6350',
          color: '#ffffff',
        }}
      >
        <div style={{ fontSize: 80 }}>{site.name}</div>
        <div style={{ fontSize: 36, marginTop: 24, color: '#f9e1da', maxWidth: 900 }}>
          {site.headline}
        </div>
      </div>
    ),
    { ...size }
  );
}
