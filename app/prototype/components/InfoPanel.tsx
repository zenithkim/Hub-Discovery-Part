import { SectionConfig, UserSegment, UserState, ThemeMode, ScreenId } from '../types';
import { SEGMENT_META, USER_STATE_LABELS, LAYOUT_TYPE_LABELS } from '../mockData';

const SCREEN_LABELS: Record<ScreenId, string> = {
  'hub': '메인 허브',
  'point-history': '적립 내역',
  'naver-ad-detail': '네이버 광고 상세',
  'shopping-detail': '쇼핑 상세',
  'ad-list-detail': '광고 리스트 상세',
  'buzz-booster': '버즈부스터 (출석체크)',
  'interstitial': '인터스티셜',
  'bridge-page': '브릿지 페이지 (랜딩)',
  'premium-ua': 'Premium UA (웹뷰)',
  'daily-reward': '오늘의 선물 상자',
  'lucky-draw': '행운뽑기',
};

export function InfoPanel({
  sections,
  activeSegment,
  userState,
  themeMode,
  currentScreen,
}: {
  sections: SectionConfig[];
  activeSegment: UserSegment | null;
  userState: UserState;
  themeMode: ThemeMode;
  currentScreen: ScreenId;
}) {
  const enabledCount = sections.filter((s) => s.enabled).length;

  return (
    <div className="space-y-4">
      {/* 카피머신 바로가기 CTA */}
      <a
        href="/"
        className="block bg-gradient-to-r from-[#f55b4f] to-[#ff7b6b] rounded-2xl p-4 text-white hover:shadow-lg hover:scale-[1.02] transition-all group"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] text-white/70 font-medium mb-0.5">TOOL</p>
            <p className="text-[13px] font-bold">광고 카피 머신</p>
            <p className="text-[10px] text-white/80 mt-0.5">AI로 카피 생성하기</p>
          </div>
          <span className="text-xl group-hover:translate-x-1 transition-transform">
            &#x270F;&#xFE0F;
          </span>
        </div>
      </a>

      {/* 현재 설정 요약 */}
      <div className="bg-white rounded-2xl p-4">
        <h3 className="text-[13px] font-bold text-gray-800 mb-3">현재 설정</h3>
        <div className="space-y-2.5">
          <div>
            <p className="text-[9px] text-gray-400 mb-0.5">현재 화면</p>
            <span className={`text-[11px] font-bold ${currentScreen === 'hub' ? 'text-gray-700' : 'text-blue-600'}`}>
              {SCREEN_LABELS[currentScreen]}
            </span>
          </div>
          <div>
            <p className="text-[9px] text-gray-400 mb-0.5">세그먼트</p>
            {activeSegment ? (
              <div className="flex items-center gap-1.5">
                <span>{SEGMENT_META[activeSegment].emoji}</span>
                <span className="text-[12px] font-bold" style={{ color: SEGMENT_META[activeSegment].color }}>
                  {activeSegment}
                </span>
              </div>
            ) : (
              <span className="text-[11px] text-gray-400">미선택 (기본 순서)</span>
            )}
          </div>
          <div>
            <p className="text-[9px] text-gray-400 mb-0.5">활성 섹션</p>
            <span className="text-[12px] font-bold text-gray-700">{enabledCount} / {sections.length}</span>
          </div>
          <div>
            <p className="text-[9px] text-gray-400 mb-0.5">CTA 상태</p>
            <span className="text-[11px] text-gray-700">{USER_STATE_LABELS[userState]}</span>
          </div>
          <div>
            <p className="text-[9px] text-gray-400 mb-0.5">테마</p>
            <span className="text-[11px] text-gray-700">
              {themeMode === 'dark' ? '🌙 다크' : '☀️ 라이트'}
            </span>
          </div>
        </div>
      </div>

      {/* 섹션 순서 표시 */}
      <div className="bg-white rounded-2xl p-4">
        <h3 className="text-[13px] font-bold text-gray-800 mb-3">섹션 순서</h3>
        <div className="space-y-1">
          {sections.map((s, i) => (
            <div key={s.id} className={`flex items-center gap-2 py-1 ${!s.enabled ? 'opacity-30' : ''}`}>
              <span className="text-[10px] text-gray-400 font-mono w-4 text-right">{i + 1}</span>
              <span className="text-xs">{s.icon}</span>
              <div className="flex-1 min-w-0">
                <span className="text-[10px] text-gray-600">{s.label}</span>
                {s.layoutType && (
                  <span className="ml-1 text-[8px] text-gray-300">
                    {LAYOUT_TYPE_LABELS[s.layoutType] || s.layoutType}
                  </span>
                )}
              </div>
              {!s.enabled && <span className="text-[8px] text-gray-400 ml-auto">OFF</span>}
            </div>
          ))}
        </div>
      </div>

      {/* 섹션 타입 범례 */}
      <div className="bg-white rounded-2xl p-4">
        <h3 className="text-[13px] font-bold text-gray-800 mb-3">섹션 타입 (PRD)</h3>
        <div className="space-y-1.5">
          {[
            { type: '광고 섹션', desc: 'CPC/CPA/CPE 광고', color: 'bg-blue-100 text-blue-700' },
            { type: '아이콘 프로모션', desc: '아이콘 그리드 진입점', color: 'bg-purple-100 text-purple-700' },
            { type: '배너 프로모션', desc: '풀 너비 배너형', color: 'bg-pink-100 text-pink-700' },
            { type: '유저 프로필 배너', desc: '적립 현황 표시', color: 'bg-green-100 text-green-700' },
            { type: '멀티 광고', desc: 'UA/네이버 멀티미션', color: 'bg-amber-100 text-amber-700' },
            { type: '네이버 광고', desc: '외부 네트워크', color: 'bg-gray-100 text-gray-700' },
            { type: '페이지 토털 리워드', desc: '총 적립 가능 포인트', color: 'bg-red-100 text-red-700' },
          ].map((t) => (
            <div key={t.type} className="flex items-center gap-2">
              <span className={`text-[8px] px-1.5 py-0.5 rounded font-medium ${t.color}`}>{t.type}</span>
              <span className="text-[9px] text-gray-400">{t.desc}</span>
            </div>
          ))}
        </div>
      </div>

      {/* PRD 가설 연결 */}
      <div className="bg-white rounded-2xl p-4">
        <h3 className="text-[13px] font-bold text-gray-800 mb-3">PRD 가설 연결</h3>
        <div className="space-y-3">
          <div>
            <p className="text-[10px] font-medium text-indigo-600 mb-0.5">섹션 배치 다변화</p>
            <p className="text-[9px] text-gray-500 leading-relaxed">
              유저 세그먼트별 섹션 순서 변경으로 광고 선호도 기반 개인화 → Click DAU 최적화
            </p>
          </div>
          <div>
            <p className="text-[10px] font-medium text-orange-600 mb-0.5">크로스 피처 액티베이션</p>
            <p className="text-[9px] text-gray-500 leading-relaxed">
              1피처→2피처 전환 시 방문 빈도 147% 상승. A/B 결과: 교차 참여율 +27.9%p
            </p>
          </div>
          <div>
            <p className="text-[10px] font-medium text-emerald-600 mb-0.5">플로팅 CTA (NBA)</p>
            <p className="text-[9px] text-gray-500 leading-relaxed">
              Next Best Action 예측 CTA로 신규/라이트 유저 동기부여. 구현 난이도 &apos;하&apos;
            </p>
          </div>
          <div>
            <p className="text-[10px] font-medium text-violet-600 mb-0.5">다크모드 + 테마 커스텀</p>
            <p className="text-[9px] text-gray-500 leading-relaxed">
              퍼블리셔별 디자인 토큰 적용으로 브랜드 일관성 유지 + 사용자 경험 개선
            </p>
          </div>
        </div>
      </div>

      {/* 핵심 지표 */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-4 text-white">
        <h3 className="text-[13px] font-bold mb-3">목표 지표</h3>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-gray-400">CTR 개선</span>
            <span className="text-[11px] font-bold text-[#f55b4f]">+3~5%p</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-gray-400">Hub→Feature adoption</span>
            <span className="text-[11px] font-bold text-amber-400">+15%</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-gray-400">R-VER</span>
            <span className="text-[11px] font-bold text-green-400">80%+</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-gray-400">ARPDAU (가드)</span>
            <span className="text-[11px] font-bold text-gray-300">유지</span>
          </div>
        </div>
      </div>
    </div>
  );
}
