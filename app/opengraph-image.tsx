import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'BABBADOO | كل حاجة… ببساطة';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#030404',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'system-ui, sans-serif',
          border: '12px solid #231F20',
          position: 'relative',
        }}
      >
        {/* Ambient Gold Halo */}
        <div
          style={{
            position: 'absolute',
            width: '600px',
            height: '600px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(231,205,123,0.12) 0%, rgba(3,4,4,0) 70%)',
          }}
        />

        {/* Monogram Box */}
        <div
          style={{
            width: '110px',
            height: '110px',
            borderRadius: '28px',
            background: '#231F20',
            border: '2px solid #E7CD7B',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '32px',
          }}
        >
          <span
            style={{
              fontSize: '64px',
              fontWeight: '900',
              color: '#E7CD7B',
            }}
          >
            B
          </span>
        </div>

        {/* Title Latin */}
        <div
          style={{
            fontSize: '52px',
            fontWeight: '900',
            letterSpacing: '0.15em',
            color: '#FFFFFF',
            marginBottom: '14px',
          }}
        >
          BABBADOO
        </div>

        {/* Title Arabic & Tagline */}
        <div
          style={{
            fontSize: '36px',
            fontWeight: '700',
            color: '#E7CD7B',
            marginBottom: '18px',
          }}
        >
          بابادو
        </div>

        <div
          style={{
            fontSize: '24px',
            fontWeight: '500',
            color: '#E0DDDC',
          }}
        >
          كل حاجة… ببساطة · الزقازيق، الشرقية
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
