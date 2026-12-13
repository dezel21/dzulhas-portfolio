import { ImageResponse } from 'next/og';
import { PROFILE } from '@/data';

export const alt = PROFILE.name;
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
          padding: '80px',
          backgroundColor: '#0B1120',
          backgroundImage:
            'linear-gradient(#1E293B 1px, transparent 1px), linear-gradient(90deg, #1E293B 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          color: '#F8FAFC'
        }}
      >
        <div style={{ display: 'flex', width: 64, height: 6, backgroundColor: '#3B82F6', marginBottom: 32 }} />
        <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.1 }}>{PROFILE.name}</div>
        <div style={{ fontSize: 30, color: '#94A3B8', marginTop: 24, lineHeight: 1.4 }}>{PROFILE.subtitle}</div>
      </div>
    ),
    size
  );
}
