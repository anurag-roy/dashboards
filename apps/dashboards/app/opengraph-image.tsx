import { ImageResponse } from 'next/og';

import { productOrder, products, templatePrice } from '@/app/showcase/products';
import { siteConfig } from '@/app/siteConfig';

export const alt = 'Dashboards product demos';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const productColors = {
  orbit: '#1664ec',
  audit: '#c51c69',
  pulse: '#007758',
  nova: '#5945e2',
};

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        background: '#faf8f2',
        color: '#25251b',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        justifyContent: 'space-between',
        padding: '64px 72px',
        width: '100%',
      }}
    >
      <div style={{ display: 'flex', fontSize: 30, fontWeight: 600 }}>{siteConfig.name}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div style={{ display: 'flex', fontSize: 88, fontWeight: 700, letterSpacing: -6 }}>Dashboard templates</div>
        <div style={{ color: '#545044', display: 'flex', fontSize: 27, maxWidth: 820 }}>{siteConfig.description}</div>
      </div>
      <div style={{ display: 'flex', gap: 14 }}>
        {productOrder.map((product) => (
          <div
            key={product}
            style={{
              alignItems: 'center',
              background: '#fff',
              border: '1px solid #e7e2d6',
              borderRadius: 14,
              display: 'flex',
              flex: 1,
              fontSize: 22,
              gap: 10,
              padding: '20px 16px',
            }}
          >
            <span style={{ background: productColors[product], borderRadius: 4, height: 12, width: 12 }} />
            {products[product].name} · {templatePrice}
          </div>
        ))}
      </div>
    </div>,
    size
  );
}
