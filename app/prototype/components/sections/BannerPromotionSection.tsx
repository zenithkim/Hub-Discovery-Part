export function BannerPromotionSection() {
  /* Figma: Section Module + banner_event style
     - radius: 16px (section module)
     - Inner banner: radius 12px, padding 12px
     - bg: var(--hub-img-bg) as placeholder
     - AD badge overlay */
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
            배너 프로모션
          </span>
        </div>

        {/* Banner image area: radius 12px */}
        <div
          style={{
            position: 'relative',
            borderRadius: 12,
            overflow: 'hidden',
            backgroundColor: 'var(--hub-img-bg)',
          }}
        >
          {/* Image placeholder: 16:9 aspect ratio */}
          <div
            style={{
              width: '100%',
              paddingTop: '56.25%',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                fontSize: 40,
                opacity: 0.2,
              }}
            >
              🖼️
            </span>
          </div>
          {/* AD badge */}
          <div
            style={{
              position: 'absolute',
              bottom: 8,
              right: 8,
            }}
          >
            <span
              style={{
                fontSize: 10,
                fontWeight: 700,
                paddingLeft: 6,
                paddingRight: 6,
                paddingTop: 2,
                paddingBottom: 2,
                borderRadius: 4,
                backgroundColor: 'rgba(0,0,0,0.4)',
                color: 'rgba(255,255,255,0.8)',
                display: 'inline-block',
              }}
            >
              AD
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
