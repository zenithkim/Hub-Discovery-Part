'use client';
import { useRef, useCallback, useState, useEffect } from 'react';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
  DragStartEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
  arrayMove,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

import { SectionConfig, SectionId, ScreenId, UserState, CrossFeatureModalData } from '../types';
import { FloatingCTA } from './FloatingCTA';
import { CrossFeatureModal } from './CrossFeatureModal';

import { ServiceNoticeSection } from './sections/ServiceNoticeSection';
import { UserProfileBannerSection } from './sections/UserProfileBannerSection';
import { BuzzBoosterSection } from './sections/BuzzBoosterSection';
import { IconPromotionSection } from './sections/IconPromotionSection';
import { HubPromotionSection } from './sections/HubPromotionSection';
import { BannerPromotionSection } from './sections/BannerPromotionSection';
import { CPCInstantSection } from './sections/CPCInstantSection';
import { ProductSection } from './sections/ProductSection';
import { MultiMissionSection } from './sections/MultiMissionSection';
import { AllAdsSection } from './sections/AllAdsSection';
import { NetworkAdBanner } from './sections/NetworkAdBanner';
import { PageTotalRewardSection } from './sections/PageTotalRewardSection';
import { EarningHistorySection } from './sections/EarningHistorySection';
import { PromoBannerSection } from './sections/PromoBannerSection';
import { RecommendedCPASection } from './sections/RecommendedCPASection';
import { CPCRollingBannerSection } from './sections/CPCRollingBannerSection';

// 섹션 ID → 클릭 시 이동할 화면 매핑 (PRD 기준)
const SECTION_SCREEN_MAP: Partial<Record<SectionId, ScreenId>> = {
  'service-notice':      'bridge-page',       // 공지 → 브릿지 페이지
  'icon-promotion':      'point-history',     // 적립내역 아이콘 → 포인트 히스토리
  'buzz-booster':        'buzz-booster',      // 버즈부스터 배너 → 출석체크
  'cpc-instant':         'ad-list-detail',    // CPC 섹션 → 리스트형 상세
  'user-profile-banner': 'bridge-page',       // 유틸리티 배너 → 브릿지 페이지
  'all-ads':             'naver-ad-detail',   // 전체 광고 피드 → 광고 상세
  'hub-promotion':       'interstitial',      // 허브 프로모션 → 인터스티셜
  'product':             'shopping-detail',   // 상품별 → 쇼핑 상세
  'multi-mission':       'premium-ua',        // 멀티미션 → 프리미엄 UA
  // promo-banner: 배너별 동적 매핑 (screenOverride로 처리)
  'banner-promotion':    'bridge-page',       // 배너 프로모션 → 브릿지 페이지
  'network-banner':      'naver-ad-detail',   // 네트워크 배너 → 네이버 광고 상세
};

function SectionContent({
  id,
  onFeatureClick,
  onToast,
  bannerIndex,
  onBannerAdvance,
  onBannerAutoAdvance,
}: {
  id: SectionId;
  onFeatureClick?: (f: string) => void;
  onToast?: () => void;
  bannerIndex?: number;
  onBannerAdvance?: () => void;
  onBannerAutoAdvance?: () => void;
}) {
  switch (id) {
    case 'service-notice':      return <ServiceNoticeSection />;
    case 'user-profile-banner': return <UserProfileBannerSection />;
    case 'buzz-booster':        return <BuzzBoosterSection />;
    case 'icon-promotion':      return <IconPromotionSection />;
    case 'hub-promotion':       return <HubPromotionSection onFeatureClick={onFeatureClick} />;
    case 'banner-promotion':    return <BannerPromotionSection />;
    case 'cpc-instant':         return <CPCInstantSection />;
    case 'product':             return <ProductSection />;
    case 'multi-mission':       return <MultiMissionSection />;
    case 'all-ads':             return <AllAdsSection />;
    case 'network-banner':      return <NetworkAdBanner />;
    case 'page-total-reward':   return <PageTotalRewardSection />;
    case 'earning-history':     return <EarningHistorySection />;
    case 'promo-banner':        return <PromoBannerSection onToast={onToast} bannerIndex={bannerIndex} onBannerAdvance={onBannerAdvance} onBannerAutoAdvance={onBannerAutoAdvance} />;
    case 'recommended-cpa':     return <RecommendedCPASection />;
    case 'cpc-rolling':         return <CPCRollingBannerSection />;
    default:                    return null;
  }
}

/* SortableSection — 드래그핸들 분리 + 클릭 네비게이션 지원
   드래그: 좌측 핸들(☰) 아이콘으로만 가능
   클릭: 섹션 본체 클릭 시 화면 전환 */
function SortableSection({
  config,
  children,
  onNavigate,
  screenOverride,
}: {
  config: SectionConfig;
  children: React.ReactNode;
  onNavigate?: (screen: ScreenId) => void;
  screenOverride?: ScreenId;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
    setActivatorNodeRef,
  } = useSortable({ id: config.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 10 : 0,
  };

  if (!config.enabled) return null;

  const targetScreen = screenOverride ?? SECTION_SCREEN_MAP[config.id];

  return (
    <div ref={setNodeRef} style={style} {...attributes} className="relative group">
      {/* 드래그 핸들 — 호버 시에만 표시 */}
      <div
        ref={setActivatorNodeRef}
        {...listeners}
        className="absolute left-0 top-0 bottom-0 w-6 z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-grab active:cursor-grabbing"
        style={{ backgroundColor: 'rgba(0,0,0,0.03)' }}
      >
        <span style={{ fontSize: 10, color: '#A1A1AA' }}>☰</span>
      </div>
      {/* 섹션 본체 — 클릭 시 네비게이션 */}
      <div
        onClick={() => {
          if (targetScreen && onNavigate) {
            onNavigate(targetScreen);
          }
        }}
        style={{ cursor: targetScreen ? 'pointer' : 'default' }}
      >
        {children}
      </div>
    </div>
  );
}

export function BenefitHubScreen({
  sections,
  userState,
  showCrossModal,
  crossModalData,
  onSectionReorder,
  onCrossModalClose,
  onNavigate,
  promoBannerIndex,
  promoBannerScreen,
  onPromoBannerAdvance,
  onPromoBannerAutoAdvance,
}: {
  sections: SectionConfig[];
  userState: UserState;
  showCrossModal: boolean;
  crossModalData: CrossFeatureModalData;
  onSectionReorder: (sections: SectionConfig[]) => void;
  onCrossModalClose: () => void;
  onNavigate?: (screen: ScreenId) => void;
  promoBannerIndex?: number;
  promoBannerScreen?: ScreenId;
  onPromoBannerAdvance?: () => void;
  onPromoBannerAutoAdvance?: () => void;
}) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  );

  // 상단 토스트 상태 (프로모션 배너 X 클릭 시 5초 노출)
  const [showToast, setShowToast] = useState(false);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleToast = useCallback(() => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setShowToast(true);
    toastTimerRef.current = setTimeout(() => setShowToast(false), 1500);
  }, []);

  useEffect(() => {
    return () => { if (toastTimerRef.current) clearTimeout(toastTimerRef.current); };
  }, []);

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = sections.findIndex((s) => s.id === active.id);
      const newIndex = sections.findIndex((s) => s.id === over.id);
      onSectionReorder(arrayMove(sections, oldIndex, newIndex));
    }
  }

  const enabledSections = sections.filter((s) => s.enabled);

  return (
    <div className="relative h-full flex flex-col">
      {/* 토스트 슬라이드 애니메이션 */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes toastSlideDown {
          from { transform: translateY(-100%); opacity: 0; }
          to   { transform: translateY(0); opacity: 1; }
        }
        @keyframes toastFadeOut {
          from { opacity: 1; }
          to   { opacity: 0; transform: translateY(-40%); }
        }
        .toast-enter { animation: toastSlideDown 0.35s ease-out forwards; }
      `}} />

      {/* 상단 토스트 — 프로모션 배너 닫기 시 5초간 노출 */}
      {showToast && (
        <div className="absolute top-2 left-3 right-3 z-30 toast-enter">
          <div className="bg-gray-900/95 backdrop-blur-sm text-white rounded-xl px-3.5 py-2.5 flex items-center gap-2.5 shadow-lg">
            <div className="w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M2 5.5L4 7.5L8 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="text-[11px] leading-snug">
              비슷한 콘텐츠는 앞으로 적게 보여드릴게요
            </span>
          </div>
        </div>
      )}

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={enabledSections.map((s) => s.id)} strategy={verticalListSortingStrategy}>
          <div className="flex-1 overflow-y-auto pb-4">
            {enabledSections.map((section) => (
              <SortableSection key={section.id} config={section} onNavigate={onNavigate} screenOverride={section.id === 'promo-banner' ? promoBannerScreen : undefined}>
                <SectionContent id={section.id} onToast={handleToast} bannerIndex={promoBannerIndex} onBannerAdvance={onPromoBannerAdvance} onBannerAutoAdvance={onPromoBannerAutoAdvance} />
              </SortableSection>
            ))}
            <div className="h-20" /> {/* 플로팅 CTA 공간 */}
          </div>
        </SortableContext>
      </DndContext>

      <FloatingCTA userState={userState} />

      {showCrossModal && (
        <CrossFeatureModal data={crossModalData} onClose={onCrossModalClose} />
      )}
    </div>
  );
}
