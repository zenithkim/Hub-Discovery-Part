'use client';
import { useCallback, useEffect, useRef } from 'react';
import { ScreenId } from '../../types';

type PromoBanner =
  | { id: string; type: 'image'; src: string; alt: string }
  | { id: string; type: 'text'; title: string; subtitle: string; gradient: string; emoji: string };

const PROMO_BANNERS: PromoBanner[] = [
  { id: 'luckybox',  type: 'image', src: '/figma-sections/promo-luckybox.png',  alt: '프로모션 배너 - 럭키박스' },
  { id: 'luckydraw', type: 'image', src: '/figma-sections/promo-luckydraw.png', alt: '프로모션 배너 - 행운뽑기' },
  {
    id: 'feature-complete', type: 'text',
    title: '오늘의 피처 완료!',
    subtitle: '10분 후에 다시 추천할게요.',
    gradient: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
    emoji: '🎯',
  },
  {
    id: 'play-hub', type: 'text',
    title: '플레이허브',
    subtitle: '더많은 포인트 받아가세요!',
    gradient: 'linear-gradient(135deg, #F97316 0%, #F43F5E 100%)',
    emoji: '🎮',
  },
];

export const PROMO_BANNER_COUNT = PROMO_BANNERS.length;

/** 배너별 클릭 시 이동할 화면 */
const PROMO_BANNER_SCREENS: ScreenId[] = [
  'daily-reward',   // luckybox   → 오늘의 선물 상자
  'lucky-draw',     // luckydraw  → 행운뽑기
  'daily-reward',   // feature-complete
  'daily-reward',   // play-hub
];

export function getPromoBannerScreen(index: number): ScreenId {
  return PROMO_BANNER_SCREENS[index % PROMO_BANNER_SCREENS.length];
}

export function PromoBannerSection({
  onToast,
  bannerIndex = 0,
  onBannerAdvance,
  onBannerAutoAdvance,
}: {
  onToast?: () => void;
  bannerIndex?: number;
  onBannerAdvance?: () => void;
  onBannerAutoAdvance?: () => void;
}) {
  const handleDismiss = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    onBannerAdvance?.();
    onToast?.();
  }, [onToast, onBannerAdvance]);

  const banner = PROMO_BANNERS[bannerIndex % PROMO_BANNERS.length];

  // "오늘의 피처 완료!" 배너 → 5초 후 자동 전환
  const autoAdvanceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (autoAdvanceRef.current) clearTimeout(autoAdvanceRef.current);
    if (banner.id === 'feature-complete' && onBannerAutoAdvance) {
      autoAdvanceRef.current = setTimeout(() => onBannerAutoAdvance(), 5000);
    }
    return () => { if (autoAdvanceRef.current) clearTimeout(autoAdvanceRef.current); };
  }, [banner.id, onBannerAutoAdvance]);

  return (
    <div className="px-4 py-2">
      <div className="relative rounded-2xl overflow-hidden">
        {/* X 닫기 버튼 */}
        <button
          onClick={handleDismiss}
          className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-black/20 flex items-center justify-center hover:bg-black/30 transition-colors z-10"
        >
          <span className="text-[11px] text-white leading-none">✕</span>
        </button>

        {banner.type === 'image' ? (
          /* 이미지 배너 */
          <img
            src={banner.src}
            alt={banner.alt}
            className="w-full block"
            draggable={false}
          />
        ) : (
          /* 텍스트 배너 */
          <div
            style={{ background: banner.gradient }}
            className="w-full px-5 py-6 flex items-center gap-4"
          >
            <div className="flex-1 min-w-0">
              <p className="text-[16px] font-bold text-white leading-tight">
                {banner.title}
              </p>
              <p className="text-[12px] text-white/80 mt-1 leading-snug">
                {banner.subtitle}
              </p>
            </div>
            <span className="text-[36px] flex-shrink-0">{banner.emoji}</span>
          </div>
        )}
      </div>

    </div>
  );
}
