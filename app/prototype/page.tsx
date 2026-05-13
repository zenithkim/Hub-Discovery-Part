'use client';
import { useState } from 'react';
import { SectionConfig, UserSegment, UserState, ThemeMode, ScreenId, CrossFeatureModalData } from './types';
import { DEFAULT_SECTIONS, SEGMENT_PRESETS, CROSS_MODAL_EXAMPLES } from './mockData';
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
  const [userState, setUserState] = useState<UserState>('attendance-incomplete');
  const [showCrossModal, setShowCrossModal] = useState(false);
  const [crossModalData, setCrossModalData] = useState<CrossFeatureModalData>(CROSS_MODAL_EXAMPLES[0]);

  // 화면 전환 상태
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('hub');
  const [screenHistory, setScreenHistory] = useState<ScreenId[]>([]);

  // 디자인 토큰 상태
  const [themeMode, setThemeMode] = useState<ThemeMode>('light');
  const [showNavBar, setShowNavBar] = useState(true);
  const [primaryColor, setPrimaryColor] = useState('#f55b4f');

  // 세그먼트 선택 → 섹션 순서 재정렬
  function handleSegmentSelect(segment: UserSegment) {
    setActiveSegment(segment);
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
  }

  // 화면 전환
  function handleNavigate(screen: ScreenId) {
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
            userState={userState}
            themeMode={themeMode}
            showNavBar={showNavBar}
            primaryColor={primaryColor}
            onSegmentSelect={handleSegmentSelect}
            onSectionToggle={handleSectionToggle}
            onSectionMove={handleSectionMove}
            onUserStateChange={setUserState}
            onCrossModalTrigger={handleCrossModalTrigger}
            onThemeModeChange={setThemeMode}
            onNavBarToggle={() => setShowNavBar((prev) => !prev)}
            onPrimaryColorChange={setPrimaryColor}
          />
        </div>

        {/* 중: 폰 프레임 */}
        <div className="flex-1 flex justify-center sticky top-[60px]">
          <PhoneFrame
            themeMode={themeMode}
            showNavBar={currentScreen === 'hub' ? showNavBar : false}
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
            showNavBar={showNavBar}
            currentScreen={currentScreen}
          />
        </div>
      </main>
    </div>
  );
}
