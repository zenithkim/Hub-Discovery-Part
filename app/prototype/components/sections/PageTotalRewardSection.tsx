export function PageTotalRewardSection() {
  /* Figma: Section Module (white card, rounded-2xl)
     - radius: 16px, padding: 20px top/bottom, 12px left/right
     - Section title: 18px, weight 700, #18181B
     - Total reward: large primary color text
     - Breakdown: secondary text + primary text per category */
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
          textAlign: 'center',
        }}
      >
        {/* Label */}
        <p
          style={{
            fontSize: 14,
            fontWeight: 500,
            color: '#A1A1AA',
          }}
        >
          이 페이지에서 적립 가능한 총 포인트
        </p>
        {/* Total reward */}
        <p
          style={{
            fontSize: 28,
            fontWeight: 800,
            color: 'var(--hub-primary)',
            marginTop: 8,
          }}
        >
          최대 12,800P
        </p>
        {/* Breakdown row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
            marginTop: 12,
          }}
        >
          <div>
            <span style={{ fontSize: 12, color: '#A1A1AA' }}>CPC </span>
            <span style={{ fontSize: 14, fontWeight: 700, color: '#18181B' }}>3,200P</span>
          </div>
          <div
            style={{
              width: 1,
              height: 14,
              backgroundColor: 'var(--hub-border)',
            }}
          />
          <div>
            <span style={{ fontSize: 12, color: '#A1A1AA' }}>CPA </span>
            <span style={{ fontSize: 14, fontWeight: 700, color: '#18181B' }}>8,600P</span>
          </div>
          <div
            style={{
              width: 1,
              height: 14,
              backgroundColor: 'var(--hub-border)',
            }}
          />
          <div>
            <span style={{ fontSize: 12, color: '#A1A1AA' }}>미션 </span>
            <span style={{ fontSize: 14, fontWeight: 700, color: '#18181B' }}>1,000P</span>
          </div>
        </div>
      </div>
    </div>
  );
}
