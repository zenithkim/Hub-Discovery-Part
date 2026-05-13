'use client';
import { useState } from 'react';

/* Figma: Section Module + Card Thumbnail (card/campaign/thumbnail — carousel)
   Section Module:
     - radius: 16px, padding: 20px top/bottom, 12px left/right
     - gap: 12px, bg: #FFFFFF
     - Section title: 18px, weight 700, #18181B
     - "더 보기" button: 14px, weight 500, #52525B

   Filter chip (tab):
     - radius: 9999, padding: 12px h, height: 32px
     - active: bg=#18181B, text=#FFFFFF, 14px weight 600
     - inactive: bg=#F3F4F6, text=#18181B, 14px weight 500

   Card Thumbnail:
     - radius: 12px
     - image area: full width, ~83px height
     - description: padding 12px h, 8px top, 12px bottom
     - campaign_title: 14px, weight 700, #18181B
     - campaign_type: 12px, weight 500, #A1A1AA
     - label_point pill: r=100, padding 8px h / 4px v, bg=primary, text=#FFF, 14px weight 700 */

export function ProductSection() {
  const [tab, setTab] = useState<'인기' | 'NEW' | '많이주는'>('인기');

  const products: Record<string, { title: string; type: string; points: number; icon: string }[]> = {
    '인기': [
      { title: '광고 타이틀', type: '광고타입', points: 6, icon: '🎮' },
      { title: '광고 타이틀', type: '광고타입', points: 6, icon: '🛍️' },
      { title: '광고 타이틀', type: '광고타입', points: 6, icon: '📱' },
      { title: '광고 타이틀', type: '광고타입', points: 6, icon: '🎧' },
    ],
    'NEW': [
      { title: '광고 타이틀', type: '광고타입', points: 6, icon: '📹' },
      { title: '광고 타이틀', type: '광고타입', points: 6, icon: '📝' },
    ],
    '많이주는': [
      { title: '광고 타이틀', type: '광고타입', points: 6, icon: '💳' },
      { title: '광고 타이틀', type: '광고타입', points: 6, icon: '🏥' },
    ],
  };

  const tabs: ('인기' | 'NEW' | '많이주는')[] = ['인기', 'NEW', '많이주는'];

  return (
    <div className="px-3">
      {/* Section Module */}
      <div
        style={{
          backgroundColor: 'var(--hub-card-bg)',
          borderRadius: 16,
          paddingTop: 20,
          paddingBottom: 20,
          paddingLeft: 12,
          paddingRight: 12,
        }}
      >
        {/* Section header */}
        <div className="flex items-center justify-between" style={{ marginBottom: 12 }}>
          <span
            style={{
              fontSize: 18,
              fontWeight: 700,
              color: '#18181B',
            }}
          >
            섹션 타이틀
          </span>
          <button
            style={{
              fontSize: 14,
              fontWeight: 500,
              color: '#52525B',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            더 보기
          </button>
        </div>

        {/* Filter chips (tabs) */}
        <div className="flex gap-2" style={{ marginBottom: 12 }}>
          {tabs.map((t) => {
            const isActive = tab === t;
            return (
              <button
                key={t}
                onClick={() => setTab(t)}
                style={{
                  borderRadius: 9999,
                  paddingLeft: 12,
                  paddingRight: 12,
                  height: 32,
                  backgroundColor: isActive ? '#18181B' : '#F3F4F6',
                  color: isActive ? '#FFFFFF' : '#18181B',
                  fontSize: 14,
                  fontWeight: isActive ? 600 : 500,
                  border: 'none',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                }}
              >
                {t}
              </button>
            );
          })}
        </div>

        {/* Card Thumbnail carousel (horizontal scroll) */}
        <div
          className="flex overflow-x-auto scrollbar-hide"
          style={{ gap: 12 }}
        >
          {products[tab].map((p, i) => (
            <div
              key={i}
              style={{
                borderRadius: 12,
                backgroundColor: 'var(--hub-card-bg)',
                border: '1px solid var(--hub-border)',
                flexShrink: 0,
                width: 140,
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              {/* Image area: full width, ~83px height */}
              <div
                style={{
                  width: '100%',
                  height: 83,
                  backgroundColor: 'var(--hub-img-bg)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span style={{ fontSize: 28, opacity: 0.25 }}>{p.icon}</span>
              </div>
              {/* Description: padding 12px h, 8px top, 12px bottom */}
              <div
                style={{
                  paddingLeft: 12,
                  paddingRight: 12,
                  paddingTop: 8,
                  paddingBottom: 12,
                }}
              >
                {/* campaign_title: 14px, weight 700, #18181B */}
                <p
                  style={{
                    fontSize: 14,
                    fontWeight: 700,
                    color: '#18181B',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {p.title}
                </p>
                {/* campaign_type: 12px, weight 500, #A1A1AA */}
                <p
                  style={{
                    fontSize: 12,
                    fontWeight: 500,
                    color: '#A1A1AA',
                    marginTop: 2,
                  }}
                >
                  {p.type}
                </p>
                {/* label_point pill: r=100, padding 8px h / 4px v, bg=primary, text=#FFF, 14px weight 700 */}
                <span
                  style={{
                    display: 'inline-block',
                    borderRadius: 100,
                    paddingLeft: 8,
                    paddingRight: 8,
                    paddingTop: 4,
                    paddingBottom: 4,
                    backgroundColor: 'var(--hub-primary)',
                    color: '#ffffff',
                    fontSize: 14,
                    fontWeight: 700,
                    marginTop: 6,
                  }}
                >
                  +{p.points}P
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
