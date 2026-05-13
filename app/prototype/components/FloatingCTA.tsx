import { UserState } from '../types';
import { FLOATING_CTA_COPY } from '../mockData';

export function FloatingCTA({ userState }: { userState: UserState }) {
  const cta = FLOATING_CTA_COPY[userState];

  /* Figma: Floating CTA button
     - rounded-full (radius 9999)
     - bg: var(--hub-primary)
     - text: white, 16px weight 700 (main), 14px weight 500 (sub)
     - shadow for elevation */
  return (
    <div
      style={{
        position: 'sticky',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 20,
        paddingLeft: 12,
        paddingRight: 12,
        paddingBottom: 16,
        paddingTop: 8,
      }}
    >
      <button
        className="w-full active:scale-[0.98] transition-all"
        style={{
          borderRadius: 9999,
          paddingLeft: 16,
          paddingRight: 16,
          paddingTop: 14,
          paddingBottom: 14,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          backgroundColor: 'var(--hub-primary)',
          color: 'var(--hub-primary-content)',
          border: 'none',
          cursor: 'pointer',
          boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
          width: '100%',
        }}
      >
        <span style={{ fontSize: 20, flexShrink: 0 }}>{cta.icon}</span>
        <div style={{ textAlign: 'left', flex: 1 }}>
          {/* Main CTA text: 16px, weight 700 */}
          <p style={{ fontSize: 16, fontWeight: 700, color: '#ffffff' }}>{cta.text}</p>
          {/* Sub text: 14px, weight 500, 80% opacity */}
          <p
            style={{
              fontSize: 14,
              fontWeight: 500,
              color: 'rgba(255,255,255,0.8)',
              marginTop: 2,
            }}
          >
            {cta.sub}
          </p>
        </div>
        <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: 18, flexShrink: 0 }}>›</span>
      </button>
    </div>
  );
}
