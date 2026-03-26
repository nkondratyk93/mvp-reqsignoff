import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'ReqSignoff — Stop digging through Slack threads to find who approved what';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%', background: '#0C0C0C', color: '#F5F5F5', fontFamily: 'sans-serif', padding: '60px' }}>
      <div style={{ fontSize: 80, marginBottom: 20 }}>✍️</div>
      <div style={{ fontSize: 48, fontWeight: 'bold', textAlign: 'center', marginBottom: 16 }}>ReqSignoff</div>
      <div style={{ fontSize: 24, color: '#737373', textAlign: 'center', maxWidth: '80%' }}>Stop digging through Slack threads to find who approved what</div>
      <div style={{ fontSize: 18, color: '#22C55E', marginTop: 40 }}>no-humans.app</div>
    </div>
  );
}
