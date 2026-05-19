'use client';
import { useState } from 'react';
import { SectionConfig, UserSegment, UserState, ThemeMode, ScreenId, CrossFeatureModalData, HubTemplate } from './types';
import { DEFAULT_SECTIONS, SEGMENT_PRESETS, CROSS_MODAL_EXAMPLES, TEMPLATE_PRESETS } from './mockData';
import { PROMO_BANNER_COUNT, getPromoBannerScreen } from './components/sections/PromoBannerSection';
import { ControlPanel } from './components/ControlPanel';
import { PhoneFrame } from './components/PhoneFrame';
import { BenefitHubScreen } from './components/BenefitHubScreen';
import { DetailScreen } from './components/DetailScreen';
import { InfoPanel } from './components/InfoPanel';

function deepCloneSections(sections: SectionConfig[]): SectionConfig[] {
  return sections.map((s) => ({ ...s }));
}

export default function PrototypePage() {
  const [sections, setSections] = useState<SectionConfig[]>(deepCloneSections(DEFAULT_SECTIONS));
  const [activeSegment, setActiveSegment] = useState<UserSegment | null>(null);
  const [activeTemplate, setActiveTemplate] = useState<HubTemplate | null>('기존');
  const [userState, setUserState] = useState<UserState>('attendance-incomplete');
  const [showCrossModal, setShowCrossModal] = useState(false);
  const [crossModalData, setCrossModalData] = useState<CrossFeatureModalData>(CROSS_MODAL_EXAMPLES[0]);

  // 화면 전환 상태
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('hub');
  const [screenHistory, setScreenHistory] = useState<ScreenId[]>([]);

  // 프로모션 배너 인덱스 (화면 복귀 시 다음 배너 노출)
  const [promoBannerIndex, setPromoBannerIndex] = useState(0);
  // X 닫기 누적 횟수 (모든 배너 dismiss → 섹션 비활성화)
  const [promoDismissCount, setPromoDismissCount] = useState(0);

  // 디자인 토큰 상태
  const [themeMode, setThemeMode] = useState<ThemeMode>('light');
  const [primaryColor, setPrimaryColor] = useState('#f55b4f');

  // 템플릿 선택 → 섹션 순서 재정렬 + hidden 처리
  function handleTemplateSelect(template: HubTemplate) {
    setActiveTemplate(template);
    setActiveSegment(null);
    setPromoBannerIndex(0);
    setPromoDismissCount(0);
    const preset = TEMPLATE_PRESETS[template];
    const hidden = new Set(preset.hiddenSections ?? []);
    setSections(() => {
      const base = deepCloneSections(DEFAULT_SECTIONS);
      const reordered = preset.order
        .map((id) => base.find((s) => s.id === id))
        .filter((s): s is SectionConfig => !!s)
        .map((s) => ({ ...s, enabled: hidden.has(s.id) ? false : s.enabled }));
      // hidden 섹션은 목록에서 아예 제거
      return reordered.filter((s) => !hidden.has(s.id));
    });
  }

  // 세그먼트 선택 → 섹션 순서 재정렬
  function handleSegmentSelect(segment: UserSegment) {
    setActiveSegment(segment);
    setActiveTemplate(null);
    setPromoBannerIndex(0);
    setPromoDismissCount(0);
    const order = SEGMENT_PRESETS[segment];
    setSections((prev) => {
      const reordered = order
        .map((id) => prev.find((s) => s.id === id))
        .filter((s): s is SectionConfig => !!s);
      return reordered;
    });
  }

  // 섹션 토글
  function handleSectionToggle(id: string) {
    setSections((prev) =>
      prev.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s))
    );
  }

  // 섹션 위/아래 이동
  function handleSectionMove(index: number, direction: 'up' | 'down') {
    setSections((prev) => {
      const next = [...prev];
      const target = direction === 'up' ? index - 1 : index + 1;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
    setActiveSegment(null); // 수동 이동 시 프리셋 해제
    setActiveTemplate(null);
  }

  // 현재 프로모 배너가 가리키는 화면
  const promoBannerScreen = getPromoBannerScreen(promoBannerIndex);

  // 화면 전환
  function handleNavigate(screen: ScreenId) {
    // 프로모 배너 클릭 → 복귀 시 다음 배너 노출
    if (screen === 'daily-reward' || screen === 'lucky-draw') {
      setPromoBannerIndex((prev) => prev + 1);
    }
    setScreenHistory((prev) => [...prev, currentScreen]);
    setCurrentScreen(screen);
  }

  function handleBack() {
    setScreenHistory((prev) => {
      const next = [...prev];
      const previous = next.pop() || 'hub';
      setCurrentScreen(previous);
      return next;
    });
  }

  // 크로스 모달 트리거
  function handleCrossModalTrigger(data: CrossFeatureModalData) {
    setCrossModalData(data);
    setShowCrossModal(true);
  }

  return (
    <div className="min-h-screen bg-[#f0f1f3]">
      {/* 헤더 */}
      <header className="bg-white border-b border-gray-200 px-6 py-3 sticky top-0 z-40">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-[#f55b4f] rounded-lg flex items-center justify-center">
              <span className="text-white text-[10px] font-bold">B</span>
            </div>
            <span className="text-[15px] font-bold text-gray-900">BenefitHub 개인화 테스트</span>
            <span className="text-[10px] bg-violet-100 text-violet-700 px-2 py-0.5 rounded-full font-medium">
              Prototype v2
            </span>
            <span className="text-[10px] bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-medium">
              Design Token
            </span>
          </div>
          <a
            href="/"
            className="text-[12px] text-gray-400 hover:text-gray-600 transition-colors"
          >
            ← 카피 머신으로
          </a>
        </div>
      </header>

      {/* 3-column 레이아웃 */}
      <main className="max-w-[1440px] mx-auto px-6 py-6 flex gap-6 items-start">
        {/* 좌: 컨트롤 패널 */}
        <div className="w-[320px] flex-shrink-0 sticky top-[60px] max-h-[calc(100vh-80px)] overflow-y-auto scrollbar-hide">
          <ControlPanel
            sections={sections}
            activeSegment={activeSegment}
            activeTemplate={activeTemplate}
            userState={userState}
            themeMode={themeMode}
            primaryColor={primaryColor}
            onSegmentSelect={handleSegmentSelect}
            onTemplateSelect={handleTemplateSelect}
            onSectionToggle={handleSectionToggle}
            onSectionMove={handleSectionMove}
            onUserStateChange={setUserState}
            onThemeModeChange={setThemeMode}
            onPrimaryColorChange={setPrimaryColor}
          />
        </div>

        {/* 중: 폰 프레임 */}
        <div className="flex-1 flex justify-center sticky top-[60px]">
          <PhoneFrame
            themeMode={themeMode}
            primaryColor={primaryColor}
            showAppBar={currentScreen === 'hub'}
          >
            {currentScreen === 'hub' ? (
              <BenefitHubScreen
                sections={sections}
                userState={userState}
                showCrossModal={showCrossModal}
                crossModalData={crossModalData}
                onSectionReorder={setSections}
                onCrossModalClose={() => setShowCrossModal(false)}
                onNavigate={handleNavigate}
                promoBannerIndex={promoBannerIndex}
                promoBannerScreen={promoBannerScreen}
                onPromoBannerAdvance={() => {
                  setPromoBannerIndex((prev) => prev + 1);
                  setPromoDismissCount((prev) => {
                    const next = prev + 1;
                    if (next >= PROMO_BANNER_COUNT) {
                      setSections((s) =>
                        s.map((sec) => sec.id === 'promo-banner' ? { ...sec, enabled: false } : sec)
                      );
                    }
                    return next;
                  });
                }}
                onPromoBannerAutoAdvance={() => setPromoBannerIndex((prev) => prev + 1)}
              />
            ) : (
              <DetailScreen
                screenId={currentScreen}
                onBack={handleBack}
                onNavigate={handleNavigate}
              />
            )}
          </PhoneFrame>
        </div>

        {/* 우: 정보 패널 */}
        <div className="w-[260px] flex-shrink-0 sticky top-[60px] max-h-[calc(100vh-80px)] overflow-y-auto scrollbar-hide">
          <InfoPanel
            sections={sections}
            activeSegment={activeSegment}
            userState={userState}
            themeMode={themeMode}
            currentScreen={currentScreen}
          />
        </div>
      </main>
    </div>
  );
}
