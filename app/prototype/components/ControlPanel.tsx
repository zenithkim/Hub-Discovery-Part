'use client';
import { SectionConfig, UserSegment, UserState, ThemeMode, HubTemplate } from '../types';
import { SEGMENT_META, USER_STATE_LABELS, FLOATING_CTA_COPY, THEME_COLOR_PRESETS, TEMPLATE_PRESETS } from '../mockData';

export function ControlPanel({
  sections,
  activeSegment,
  activeTemplate,
  userState,
  themeMode,
  primaryColor,
  onSegmentSelect,
  onTemplateSelect,
  onSectionToggle,
  onSectionMove,
  onUserStateChange,
  onThemeModeChange,
  onPrimaryColorChange,
}: {
  sections: SectionConfig[];
  activeSegment: UserSegment | null;
  activeTemplate: HubTemplate | null;
  userState: UserState;
  themeMode: ThemeMode;
  primaryColor: string;
  onSegmentSelect: (segment: UserSegment) => void;
  onTemplateSelect: (template: HubTemplate) => void;
  onSectionToggle: (id: string) => void;
  onSectionMove: (index: number, direction: 'up' | 'down') => void;
  onUserStateChange: (state: UserState) => void;
  onThemeModeChange: (mode: ThemeMode) => void;
  onPrimaryColorChange: (color: string) => void;
}) {
  const segments: UserSegment[] = ['루틴형', '탐색형', '보상수집형', '신규'];
  const userStates: UserState[] = [
    'attendance-incomplete', 'luckybox-unopened', 'mission-one-left', 'all-complete', 'new-user',
  ];

  return (
    <div className="space-y-4">
      {/* 테마 설정 */}
      <div className="bg-white rounded-2xl p-4">
        <h3 className="text-[13px] font-bold text-gray-800 mb-3">테마 설정</h3>

        {/* 다크모드 토글 */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-sm">{themeMode === 'dark' ? '🌙' : '☀️'}</span>
            <span className="text-[11px] text-gray-600">
              {themeMode === 'dark' ? '다크 모드' : '라이트 모드'}
            </span>
          </div>
          <button
            onClick={() => onThemeModeChange(themeMode === 'light' ? 'dark' : 'light')}
            className={`relative w-9 h-5 rounded-full transition-colors ${
              themeMode === 'dark' ? 'bg-indigo-500' : 'bg-gray-200'
            }`}
          >
            <div
              className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${
                themeMode === 'dark' ? 'translate-x-4' : 'translate-x-0.5'
              }`}
            />
          </button>
        </div>

        {/* Primary 컬러 선택 */}
        <div>
          <p className="text-[9px] text-gray-400 mb-1.5">퍼블리셔 테마 컬러</p>
          <div className="flex gap-2 flex-wrap">
            {THEME_COLOR_PRESETS.map((preset) => (
              <button
                key={preset.value}
                onClick={() => onPrimaryColorChange(preset.value)}
                className={`w-7 h-7 rounded-full border-2 transition-all ${
                  primaryColor === preset.value ? 'border-gray-800 scale-110' : 'border-transparent'
                }`}
                style={{ backgroundColor: preset.value }}
                title={preset.name}
              />
            ))}
          </div>
        </div>
      </div>

      {/* 허브 템플릿 선택 */}
      <div className="bg-white rounded-2xl p-4">
        <h3 className="text-[13px] font-bold text-gray-800 mb-3">허브 템플릿</h3>
        <div className="grid grid-cols-2 gap-2">
          {(Object.keys(TEMPLATE_PRESETS) as HubTemplate[]).map((tmpl) => {
            const active = activeTemplate === tmpl;
            const preset = TEMPLATE_PRESETS[tmpl];
            const isNew = tmpl === 'New';
            return (
              <button
                key={tmpl}
                onClick={() => onTemplateSelect(tmpl)}
                className={`text-left p-3 rounded-xl border-2 transition-all ${
                  active
                    ? isNew
                      ? 'border-violet-500 bg-violet-50'
                      : 'border-gray-800 bg-gray-50'
                    : 'border-gray-100 hover:border-gray-200 bg-white'
                }`}
              >
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="text-base">{isNew ? '✨' : '📋'}</span>
                  <span className={`text-[12px] font-bold ${
                    active ? (isNew ? 'text-violet-600' : 'text-gray-800') : 'text-gray-700'
                  }`}>
                    {tmpl}
                  </span>
                  {isNew && (
                    <span className="text-[8px] bg-violet-100 text-violet-600 px-1.5 py-0.5 rounded-full font-bold">
                      v2
                    </span>
                  )}
                </div>
                <p className="text-[9px] text-gray-400 leading-snug">{preset.desc}</p>
                {active && (
                  <div className="mt-2 space-y-0.5">
                    {preset.order.slice(0, 3).map((id, i) => {
                      const sec = sections.find((s) => s.id === id);
                      return sec ? (
                        <p key={id} className="text-[9px] text-gray-500">
                          <span className="text-gray-300 font-mono mr-1">{i + 1}</span>
                          {sec.icon} {sec.label}
                        </p>
                      ) : null;
                    })}
                  </div>
                )}
              </button>
            );
          })}
        </div>
        {activeTemplate && (
          <div className="mt-2 flex items-center gap-1.5">
            <span className={`w-1.5 h-1.5 rounded-full ${activeTemplate === 'New' ? 'bg-violet-500' : 'bg-gray-800'}`} />
            <span className={`text-[10px] font-medium ${activeTemplate === 'New' ? 'text-violet-600' : 'text-gray-700'}`}>
              {activeTemplate} 템플릿 적용됨
            </span>
          </div>
        )}
      </div>

      {/* 세그먼트 선택 */}
      <div className="bg-white rounded-2xl p-4">
        <h3 className="text-[13px] font-bold text-gray-800 mb-3">유저 세그먼트</h3>
        <div className="grid grid-cols-2 gap-2">
          {segments.map((seg) => {
            const meta = SEGMENT_META[seg];
            const active = activeSegment === seg;
            return (
              <button
                key={seg}
                onClick={() => onSegmentSelect(seg)}
                className={`text-left p-2.5 rounded-xl border-2 transition-all ${
                  active
                    ? 'border-[#f55b4f] bg-[#f55b4f]/5'
                    : 'border-gray-100 hover:border-gray-200 bg-white'
                }`}
              >
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span className="text-base">{meta.emoji}</span>
                  <span className={`text-[12px] font-bold ${active ? 'text-[#f55b4f]' : 'text-gray-700'}`}>
                    {seg}
                  </span>
                </div>
                <p className="text-[9px] text-gray-400 leading-snug">{meta.desc}</p>
              </button>
            );
          })}
        </div>
        {activeSegment && (
          <div className="mt-2 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#f55b4f]" />
            <span className="text-[10px] text-[#f55b4f] font-medium">
              {activeSegment} 프리셋 적용됨
            </span>
          </div>
        )}
      </div>

      {/* 섹션 순서 / 토글 */}
      <div className="bg-white rounded-2xl p-4">
        <h3 className="text-[13px] font-bold text-gray-800 mb-1">섹션 순서 / 토글</h3>
        <p className="text-[9px] text-gray-400 mb-3">{sections.filter(s => s.enabled).length}개 활성 / {sections.length}개 전체</p>
        <div className="space-y-1">
          {sections.map((section, index) => (
            <div
              key={section.id}
              className={`flex items-center gap-2 px-2.5 py-2 rounded-xl transition-colors ${
                section.enabled ? 'bg-gray-50' : 'bg-gray-50/50'
              }`}
            >
              {/* 순서 컨트롤 */}
              <div className="flex flex-col gap-0.5">
                <button
                  onClick={() => onSectionMove(index, 'up')}
                  disabled={index === 0}
                  className="text-[8px] text-gray-400 hover:text-gray-600 disabled:opacity-20"
                >
                  ▲
                </button>
                <button
                  onClick={() => onSectionMove(index, 'down')}
                  disabled={index === sections.length - 1}
                  className="text-[8px] text-gray-400 hover:text-gray-600 disabled:opacity-20"
                >
                  ▼
                </button>
              </div>

              {/* 아이콘 + 라벨 */}
              <span className="text-sm">{section.icon}</span>
              <div className="flex-1 min-w-0">
                <span className={`text-[11px] ${section.enabled ? 'text-gray-700 font-medium' : 'text-gray-400'}`}>
                  {section.label}
                </span>
                {section.layoutType && (
                  <span className="ml-1 text-[8px] text-gray-300 font-mono">{section.layoutType}</span>
                )}
              </div>

              {/* 순서 번호 */}
              <span className="text-[9px] text-gray-300 font-mono">{index + 1}</span>

              {/* 토글 */}
              <button
                onClick={() => onSectionToggle(section.id)}
                className={`relative w-9 h-5 rounded-full transition-colors ${
                  section.enabled ? 'bg-[#f55b4f]' : 'bg-gray-200'
                }`}
              >
                <div
                  className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${
                    section.enabled ? 'translate-x-4' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 플로팅 CTA 상태 */}
      <div className="bg-white rounded-2xl p-4">
        <h3 className="text-[13px] font-bold text-gray-800 mb-3">플로팅 CTA 상태</h3>
        <div className="space-y-1.5">
          {userStates.map((state) => {
            const active = userState === state;
            return (
              <button
                key={state}
                onClick={() => onUserStateChange(state)}
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-left transition-colors ${
                  active ? 'bg-[#f55b4f]/5 border border-[#f55b4f]/20' : 'hover:bg-gray-50'
                }`}
              >
                <span className={`w-3 h-3 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                  active ? 'border-[#f55b4f]' : 'border-gray-300'
                }`}>
                  {active && <span className="w-1.5 h-1.5 rounded-full bg-[#f55b4f]" />}
                </span>
                <span className="text-sm">{FLOATING_CTA_COPY[state].icon}</span>
                <span className={`text-[11px] ${active ? 'text-[#f55b4f] font-medium' : 'text-gray-600'}`}>
                  {USER_STATE_LABELS[state]}
                </span>
              </button>
            );
          })}
        </div>
        <div className="mt-3 bg-gray-50 rounded-xl p-2.5">
          <p className="text-[9px] text-gray-400 mb-1">미리보기</p>
          <p className="text-[11px] font-bold text-[#f55b4f]">{FLOATING_CTA_COPY[userState].text}</p>
          <p className="text-[9px] text-gray-500 mt-0.5">{FLOATING_CTA_COPY[userState].sub}</p>
        </div>
      </div>

    </div>
  );
}
