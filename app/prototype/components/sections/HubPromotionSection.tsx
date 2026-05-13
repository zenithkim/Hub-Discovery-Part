export function HubPromotionSection({ onFeatureClick }: { onFeatureClick?: (feature: string) => void }) {
  /* Figma: Section Module + feature cards
     Section Module:
       - radius: 16px, padding: 20px top/bottom, 12px left/right
       - Section title: 18px, weight 700, #18181B
       - "더 보기" button: 14px, weight 500, #52525B
     Feature cards:
       - Each card: white bg, border, rounded-xl
       - Icon wrapper: radius 8px, colored bg
       - Name: 14px, weight 700, #18181B
       - Reward: 12px, weight 500, #A1A1AA */
  const features = [
    { name: '럭키박스', emoji: '🎁', reward: '최대 500P', status: '오늘 미오픈', bg: '#FEF3C7' },
    { name: '행운뽑기', emoji: '🎰', reward: '최대 300P', status: '3회 남음',    bg: '#DBEAFE' },
    { name: '미션팩',   emoji: '🎮', reward: '최대 1,000P', status: '2개 대기',  bg: '#F3E8FF' },
  ];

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
            허브 프로모션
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

        {/* Feature grid */}
        <div className="grid grid-cols-3" style={{ gap: 12 }}>
          {features.map((f, i) => (
            <button
              key={i}
              onClick={() => onFeatureClick?.(f.name)}
              className="active:scale-95 transition-transform"
              style={{
                borderRadius: 12,
                padding: 12,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 6,
                textAlign: 'center',
                backgroundColor: 'var(--hub-card-bg)',
                border: '1px solid var(--hub-border)',
                cursor: 'pointer',
              }}
            >
              {/* Icon wrapper */}
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 8,
                  backgroundColor: f.bg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 20,
                }}
              >
                {f.emoji}
              </div>
              {/* Name: 14px, weight 700, #18181B */}
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 700,
                  color: '#18181B',
                }}
              >
                {f.name}
              </span>
              {/* Reward: 12px, weight 500, #A1A1AA */}
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 500,
                  color: '#A1A1AA',
                }}
              >
                {f.reward}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
