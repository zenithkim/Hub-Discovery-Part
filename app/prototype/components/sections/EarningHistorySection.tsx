export function EarningHistorySection() {
  /* Figma: Section Module + Row list
     Section Module:
       - radius: 16px, padding: 20px top/bottom, 12px left/right
       - gap: 12px, bg: #FFFFFF
       - Section title: 18px, weight 700, #18181B
       - "더 보기" button: 14px, weight 500, #52525B
     Row item:
       - title: 16px, weight 700, #18181B
       - time: 14px, weight 500, #A1A1AA
       - points: 14px, weight 700, primary (earn) or secondary (spend) */
  const history = [
    { title: '출석체크 완료',         time: '2분 전',   points: '+30P',    type: 'earn' },
    { title: '럭키박스 오픈',         time: '15분 전',  points: '+100P',   type: 'earn' },
    { title: 'CPC 광고 참여',        time: '1시간 전', points: '+50P',    type: 'earn' },
    { title: '포인트 사용 (기프티콘)', time: '어제',     points: '-2,000P', type: 'spend' },
    { title: '멀티미션 보상',         time: '어제',     points: '+300P',   type: 'earn' },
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
            최근 적립 내역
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
            전체보기
          </button>
        </div>

        {/* History rows: gap 12px via divider */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {history.map((h, i) => (
            <div key={i}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  paddingTop: 10,
                  paddingBottom: 10,
                }}
              >
                <div style={{ flex: 1, minWidth: 0 }}>
                  {/* title: 16px, weight 700, #18181B */}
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
                    {h.title}
                  </p>
                  {/* time: 14px, weight 500, #A1A1AA */}
                  <p
                    style={{
                      fontSize: 14,
                      fontWeight: 500,
                      color: '#A1A1AA',
                      marginTop: 2,
                    }}
                  >
                    {h.time}
                  </p>
                </div>
                {/* points: 14px, weight 700 */}
                <span
                  style={{
                    fontSize: 14,
                    fontWeight: 700,
                    flexShrink: 0,
                    color: h.type === 'earn' ? 'var(--hub-primary)' : '#52525B',
                  }}
                >
                  {h.points}
                </span>
              </div>
              {/* Divider */}
              {i < history.length - 1 && (
                <div
                  style={{
                    height: 1,
                    backgroundColor: 'var(--hub-border)',
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
