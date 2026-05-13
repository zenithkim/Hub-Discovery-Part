'use client';
import { useState, useCallback } from 'react';

const PROMO_BANNERS = [
  { id: 'luckybox',  src: '/figma-sections/promo-luckybox.png',  alt: '프로모션 배너 - 럭키박스' },
  { id: 'luckydraw', src: '/figma-sections/promo-luckydraw.png', alt: '프로모션 배너 - 행운뽑기' },
];

export function PromoBannerSection({ onToast }: { onToast?: () => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleDismiss = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % PROMO_BANNERS.length);
    onToast?.();
  }, [onToast]);

  const banner = PROMO_BANNERS[currentIndex];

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

        {/* 배너 이미지 */}
        <img
          src={banner.src}
          alt={banner.alt}
          className="w-full block"
          draggable={false}
        />
      </div>
    </div>
  );
}
