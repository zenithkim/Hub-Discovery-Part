'use client';
import { ThemeMode } from '../types';

export function PhoneFrame({
  children,
  themeMode = 'light',
  primaryColor = '#f55b4f',
  showAppBar = true,
}: {
  children: React.ReactNode;
  themeMode?: ThemeMode;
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

        {/* 스크롤 본문 */}
        <div
          className="relative"
          style={{
            height: showAppBar ? 560 : 620,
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
