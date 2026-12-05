import { ImageResponse } from 'next/og';

// Share image for social cards: GET /og/?title=...&eyebrow=...
export async function GET(req: Request) {
  const url = new URL(req.url);
  const title = (url.searchParams.get('title') || 'The open-source web application firewall').slice(0, 110);
  const eyebrow = (url.searchParams.get('eyebrow') || 'Open-source, self-hosted WAF').slice(0, 60);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: 'linear-gradient(135deg, #0f1017 0%, #1c1a3a 60%, #2b2770 100%)',
          color: '#fff',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <svg width="64" height="64" viewBox="0 0 32 32">
            <path fill="#5b54f0" d="M4 4h5.2v4.6h4.2V4h5.2v4.6h4.2V4H28v22a2 2 0 0 1-2 2h-5.5v-8a4.5 4.5 0 0 0-9 0v8H6a2 2 0 0 1-2-2Z" />
          </svg>
          <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: -1 }}>HostWall</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div style={{ display: 'flex', fontSize: 28, color: '#a5a1ff' }}>{eyebrow}</div>
          <div style={{ display: 'flex', fontSize: title.length > 60 ? 58 : 70, fontWeight: 700, lineHeight: 1.1, letterSpacing: -2, maxWidth: 1000 }}>{title}</div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 24, color: '#b9b8d6' }}>
          <div style={{ display: 'flex' }}>Free · Open source · One binary</div>
          <div style={{ display: 'flex' }}>hostwall.io</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, headers: { 'Cache-Control': 'public, max-age=86400, immutable' } },
  );
}
