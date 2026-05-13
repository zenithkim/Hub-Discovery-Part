'use client';
import { ThemeMode } from '../types';

export function PhoneFrame({
  children,
  themeMode = 'light',
  showNavBar = true,
  primaryColor = '#f55b4f',
  showAppBar = true,
}: {
  children: React.ReactNode;
  themeMode?: ThemeMode;
  showNavBar?: boolean;
  primaryColor?: string;
  showAppBar?: boolean;
}) {
  const isDark = themeMode === 'dark';

  return (
    <div className="flex justify-center items-start">
      <div
        className="relative rounded-[2.5rem] shadow-2xl border overflow-hidden"
        style={{
          width: 390,
          backgroundColor: isDark ? '#000' : '#fff',
          borderColor: isDark ? '#333' : '#e5e7eb',
          ['--hub-primary' as string]: primaryColor,
        }}
      >
        {/* Dynamic Island */}
        <div
          className="flex items-center justify-center pt-2 pb-1"
          style={{ backgroundColor: isDark ? '#000' : '#fff' }}
        >
          <div className="w-[120px] h-[28px] bg-black rounded-full" />
        </div>

        {/* Status bar + App bar: Figma nav-bar.png (허브 화면에서만 표시) */}
        {showAppBar && (
          <img
            src="/figma-sections/nav-bar.png"
            alt="베네핏 허브 앱바"
            className="w-full"
            style={{ display: 'block' }}
            draggable={false}
          />
        )}

        {/* 네비게이션 탭바 (ON/OFF, 허브 화면에서만) */}
        {showAppBar && showNavBar && <NavBar primaryColor={primaryColor} isDark={isDark} />}

        {/* 스크롤 본문 */}
        <div
          className="relative"
          style={{
            height: showAppBar ? (showNavBar ? 520 : 560) : 620,
            overflowY: 'auto',
            backgroundColor: showAppBar ? '#F3F4F6' : '#fff',
          }}
        >
          {children}
        </div>

        {/* 하단 홈바 */}
        <div
          className="flex justify-center py-2"
          style={{ backgroundColor: isDark ? '#111' : '#fff' }}
        >
          <div
            className="w-[134px] h-[5px] rounded-full"
            style={{ backgroundColor: isDark ? '#666' : '#1a1a1a' }}
          />
        </div>
      </div>
    </div>
  );
}

function NavBar({ primaryColor, isDark }: { primaryColor: string; isDark: boolean }) {
  const tabs = [
    { label: '홈', icon: '🏠', active: true },
    { label: '미션', icon: '🎯', active: false },
    { label: '쇼핑', icon: '🛍️', active: false },
    { label: '적립내역', icon: '📊', active: false },
  ];

  return (
    <div
      className="flex items-center border-b"
      style={{
        backgroundColor: isDark ? '#111' : '#fff',
        borderColor: isDark ? '#333' : '#e5e7eb',
      }}
    >
      {tabs.map((tab) => (
        <button
          key={tab.label}
          className="flex-1 flex flex-col items-center gap-0.5 py-2 relative"
        >
          <span className="text-[12px]">{tab.icon}</span>
          <span
            className="text-[9px] font-medium"
            style={{ color: tab.active ? primaryColor : (isDark ? '#777' : '#999') }}
          >
            {tab.label}
          </span>
          {tab.active && (
            <div
              className="absolute bottom-0 left-1/4 right-1/4 h-[2px] rounded-full"
              style={{ backgroundColor: primaryColor }}
            />
          )}
        </button>
      ))}
    </div>
  );
}
