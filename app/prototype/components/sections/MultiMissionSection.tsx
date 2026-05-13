export function MultiMissionSection() {
  /* Figma: Section Module + Card Row-Image (card/campaign/row-image)
     Section Module:
       - radius: 16px, padding: 20px top/bottom, 12px left/right
       - gap: 12px, bg: #FFFFFF
       - Section title: 18px, weight 700, #18181B
       - "더 보기" button: 14px, weight 500, #52525B

     Card Row-Image:
       - height: 104px, radius: 12px
       - padding: 8px all sides
       - content radius: 8px, gap: 12px
       - image: 168x88px, radius 8px
       - label_point pill: r=9999, padding 8px h / 6px v, bg=primary, text=white, 14px weight 700 */

  const missions = [
    { name: 'UA 멀티미션',    progress: 3, total: 5, reward: 500, color: '#6366F1', icon: '🎯' },
    { name: '네이버 멀티미션', progress: 1, total: 3, reward: 300, color: '#22C55E', icon: '🎮' },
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
            멀티미션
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

        {/* Card Row-Image items: gap 12px */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {missions.map((m, i) => {
            const pct = (m.progress / m.total) * 100;
            return (
              <div
                key={i}
                style={{
                  height: 104,
                  borderRadius: 12,
                  padding: 8,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  backgroundColor: 'var(--hub-card-bg)',
                  border: '1px solid var(--hub-border)',
                }}
              >
                {/* image: 168x88px → scaled for mobile, radius 8px */}
                <div
                  style={{
                    width: 120,
                    height: 88,
                    borderRadius: 8,
                    backgroundColor: 'var(--hub-img-bg)',
                    flexShrink: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <span style={{ fontSize: 32, opacity: 0.25 }}>{m.icon}</span>
                  {/* 진행도 표시 */}
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      height: 4,
                      backgroundColor: 'rgba(0,0,0,0.1)',
                    }}
                  >
                    <div
                      style={{
                        height: '100%',
                        width: `${pct}%`,
                        backgroundColor: m.color,
                      }}
                    />
                  </div>
                </div>
                {/* Meta-data: gap 12px */}
                <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {/* Mission name: 16px, weight 700, #18181B */}
                  <p
                    style={{
                      fontSize: 16,
                      fontWeight: 700,
                      color: '#18181B',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {m.name}
                  </p>
                  {/* Progress text: 14px, weight 500, #A1A1AA */}
                  <p
                    style={{
                      fontSize: 14,
                      fontWeight: 500,
                      color: '#A1A1AA',
                    }}
                  >
                    {m.progress}/{m.total} 완료
                  </p>
                  {/* label_point pill: r=9999, padding 8px h / 6px v, 14px weight 700 */}
                  <span
                    style={{
                      display: 'inline-block',
                      alignSelf: 'flex-start',
                      borderRadius: 9999,
                      paddingLeft: 8,
                      paddingRight: 8,
                      paddingTop: 6,
                      paddingBottom: 6,
                      backgroundColor: 'var(--hub-point-bg)',
                      color: 'var(--hub-point-content)',
                      fontSize: 14,
                      fontWeight: 700,
                    }}
                  >
                    {m.reward}P
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
