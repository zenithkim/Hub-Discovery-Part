'use client';
import { useState, useEffect, useRef, useCallback } from 'react';

const CPC_ADS = [
  { letter: 'Z', iconBg: '#6B21A8', title: '인기 티셔츠 특가 확인하기',  brand: '지그재그', points: '2P' },
  { letter: 'N', iconBg: '#03C75A', title: '네이버 쇼핑 첫 구매 혜택',   brand: '네이버',  points: '5P' },
  { letter: 'K', iconBg: '#FFCD00', title: '카카오톡 선물하기 할인',     brand: '카카오',  points: '3P' },
  { letter: 'C', iconBg: '#FF0000', title: '쿠팡 로켓배송 특가 상품',    brand: '쿠팡',   points: '4P' },
  { letter: 'T', iconBg: '#3182F6', title: '토스 만보기 걷기 챌린지',    brand: '토스',   points: '3P' },
];

export function CPCRollingBannerSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fade, setFade] = useState(true);
  const dragStartX = useRef<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const animateTo = useCallback((index: number) => {
    setFade(false);
    setTimeout(() => {
      setCurrentIndex(index);
      setFade(true);
    }, 150);
  }, []);

  const goNext = useCallback(() => {
    animateTo((currentIndex + 1) % CPC_ADS.length);
  }, [currentIndex, animateTo]);

  const goPrev = useCallback(() => {
    animateTo((currentIndex - 1 + CPC_ADS.length) % CPC_ADS.length);
  }, [currentIndex, animateTo]);

  // 10초 자동 롤링
  useEffect(() => {
    timerRef.current = setInterval(goNext, 10000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [goNext]);

  const resetTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(goNext, 10000);
  }, [goNext]);

  // 터치 스와이프
  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    if (delta > 40) { goPrev(); resetTimer(); }
    else if (delta < -40) { goNext(); resetTimer(); }
    dragStartX.current = null;
  };

  const ad = CPC_ADS[currentIndex];

  return (
    <div className="px-4 py-2">
      {/* 커스텀 애니메이션 */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes coachBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        .coach-bounce { animation: coachBounce 1.8s ease-in-out infinite; }
      `}} />

      <div
        className="relative bg-white rounded-2xl overflow-hidden shadow-sm select-none touch-pan-y"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
      >
        {/* 광고 카드 */}
        <div className="px-4 pb-2 pt-3">
          <div
            className="flex items-center gap-3 transition-opacity duration-150"
            style={{ opacity: fade ? 1 : 0 }}
          >
            {/* 앱 아이콘 */}
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: ad.iconBg }}
            >
              <span className="text-white font-bold text-[16px]">{ad.letter}</span>
            </div>

            {/* 콘텐츠 */}
            <div className="flex-1 min-w-0">
              <p className="text-[12px] font-medium text-gray-900 truncate">{ad.title}</p>
              <p className="text-[10px] text-gray-400">{ad.brand}</p>
            </div>

            {/* 코치마크 + 리워드 버튼 */}
            <div className="flex flex-col items-center flex-shrink-0">
              <div className="coach-bounce relative mb-1.5">
                <div className="bg-gray-900 text-white text-[9px] px-2 py-1 rounded-md whitespace-nowrap">
                  즉시 적립
                </div>
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-gray-900 rotate-45" />
              </div>
              <button
                onClick={(e) => e.stopPropagation()}
                className="bg-[#f55b4f] text-white text-[12px] font-bold px-3.5 py-2 rounded-full hover:bg-[#e04a3f] transition-colors"
              >
                {ad.points}
              </button>
            </div>
          </div>
        </div>

        {/* 도트 인디케이터 */}
        <div className="flex justify-center gap-1.5 pb-3">
          {CPC_ADS.map((_, i) => (
            <button
              key={i}
              onClick={(e) => { e.stopPropagation(); animateTo(i); resetTimer(); }}
              className="w-1.5 h-1.5 rounded-full transition-all duration-300"
              style={{
                backgroundColor: i === currentIndex ? '#f55b4f' : '#E5E7EB',
                transform: i === currentIndex ? 'scale(1.3)' : 'scale(1)',
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
