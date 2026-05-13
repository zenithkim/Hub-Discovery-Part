export function NetworkAdBanner() {
  /* Figma: 네트워크 광고 배너
     - 섹션 모듈 없이 단독 배너 형태
     - radius: 12px, 풀너비 이미지 배너 + AD 배지
     - border: 1px solid var(--hub-border) */
  return (
    <div className="px-3">
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: 60,
          borderRadius: 12,
          overflow: 'hidden',
          backgroundColor: 'var(--hub-img-bg)',
          border: '1px solid var(--hub-border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* AD 배지 */}
        <span
          style={{
            position: 'absolute',
            top: 6,
            right: 8,
            fontSize: 10,
            fontWeight: 700,
            paddingLeft: 6,
            paddingRight: 6,
            paddingTop: 2,
            paddingBottom: 2,
            borderRadius: 4,
            backgroundColor: '#F3F4F6',
            color: '#A1A1AA',
            display: 'inline-block',
          }}
        >
          AD
        </span>
        <p
          style={{
            fontSize: 14,
            fontWeight: 500,
            color: 'var(--hub-text-tertiary)',
          }}
        >
          배너 광고
        </p>
      </div>
    </div>
  );
}
