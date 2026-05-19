import { SectionConfig, SectionId, UserSegment, UserState, CrossFeatureModalData, HubTemplate } from './types';

export const DEFAULT_SECTIONS: SectionConfig[] = [
  // Figma 이미지 기반 섹션 (활성)
  { id: 'service-notice',      label: '공지사항',           icon: '📢', enabled: true,  description: '공지 배너 (접힘/펼침)', sectionType: '공지사항' },
  { id: 'icon-promotion',      label: '아이콘 프로모션',    icon: '🏠', enabled: true,  description: '적립내역/선물상자/주간미션 아이콘', sectionType: '아이콘 프로모션 섹션' },
  { id: 'buzz-booster',        label: '베네핏 부스터',      icon: '🚀', enabled: true,  description: 'BuzzBooster 이벤트 배너', sectionType: '배너 프로모션 섹션' },
  { id: 'cpc-instant',         label: 'CPC 바로 적립',     icon: '⚡', enabled: true,  description: '즉시 적립 CPC 광고 리스트', sectionType: '광고 섹션', layoutType: 'thumbnail-list' },
  { id: 'user-profile-banner', label: '유저 프로필 배너',   icon: '👤', enabled: true,  description: '프로필 완성하고 포인트 받기', sectionType: '유저 프로필 배너 섹션' },
  { id: 'all-ads',             label: '전체 광고',          icon: '📋', enabled: true,  description: '더 많은 혜택 둘러보기 피드', sectionType: '광고 섹션', layoutType: 'list' },
  // 인터랙티브 섹션 (PRD v2)
  { id: 'promo-banner',        label: '프로모션 배너',      icon: '🎁', enabled: true,  description: 'X 닫기 → 다음 배너 전환 + 상단 토스트', sectionType: '배너 프로모션 섹션' },
  { id: 'recommended-cpa',     label: '추천 CPA',           icon: '🎯', enabled: true,  description: '1개 클릭 시 섹션 전체 미노출', sectionType: '광고 섹션' },
  { id: 'cpc-rolling',         label: 'CPC 롤링 배너',      icon: '🔄', enabled: true,  description: '자동 스와이프 + 코치마크 바운스', sectionType: '광고 섹션' },
  // 코드 기반 섹션 (Figma 이미지 없음 — 기본 비활성)
  { id: 'hub-promotion',       label: '허브 프로모션',      icon: '🎯', enabled: false, description: '럭키박스/행운뽑기/미션팩 진입점', sectionType: '배너 프로모션 섹션', layoutType: 'basic-card' },
  { id: 'product',             label: '상품별 광고',        icon: '🏷️', enabled: false, description: '카드/그리드/캐러셀/리스트 레이아웃', sectionType: '광고 섹션', layoutType: 'mini-card-grid' },
  { id: 'multi-mission',       label: '멀티미션',           icon: '🎮', enabled: false, description: 'UA + 네이버 멀티미션', sectionType: '멀티 광고 섹션', layoutType: 'basic-card' },
  { id: 'banner-promotion',    label: '배너 프로모션',      icon: '🖼️', enabled: false, description: '풀 너비 배너형 프로모션', sectionType: '배너 프로모션 섹션', layoutType: 'basic-card' },
  { id: 'network-banner',      label: '네트워크 광고',      icon: '📡', enabled: false, description: '네이버 광고 등 외부 네트워크', sectionType: '네이버 광고 섹션' },
  { id: 'page-total-reward',   label: '페이지 토탈 리워드', icon: '💰', enabled: false, description: '이 페이지 총 적립 가능 포인트', sectionType: '페이지 토털 리워드' },
  { id: 'earning-history',     label: '적립 내역',          icon: '📊', enabled: false, description: '최근 포인트 적립 히스토리', sectionType: '적립 내역' },
];

export const TEMPLATE_PRESETS: Record<HubTemplate, { desc: string; order: SectionId[]; hiddenSections?: SectionId[] }> = {
  '기존': {
    desc: '현재 운영 중인 기본 섹션 배치',
    order: [
      'service-notice', 'icon-promotion', 'buzz-booster', 'cpc-instant',
      'user-profile-banner', 'all-ads', 'promo-banner', 'recommended-cpa', 'cpc-rolling',
      'hub-promotion', 'product', 'multi-mission', 'banner-promotion',
      'network-banner', 'page-total-reward', 'earning-history',
    ],
  },
  'New': {
    desc: '프로모션 배너 → CPC 롤링 → 추천 CPA 우선 배치',
    order: [
      'promo-banner', 'cpc-rolling', 'recommended-cpa',
      'cpc-instant', 'user-profile-banner', 'all-ads',
      'hub-promotion', 'product', 'multi-mission', 'banner-promotion',
      'network-banner', 'page-total-reward', 'earning-history',
    ],
    hiddenSections: ['service-notice', 'icon-promotion', 'buzz-booster'] as SectionId[],
  },
};

export const SEGMENT_PRESETS: Record<UserSegment, SectionId[]> = {
  '루틴형': [
    'service-notice', 'icon-promotion', 'promo-banner', 'buzz-booster', 'recommended-cpa',
    'cpc-instant', 'cpc-rolling', 'user-profile-banner', 'all-ads',
    'hub-promotion', 'product', 'multi-mission', 'banner-promotion',
    'network-banner', 'page-total-reward', 'earning-history',
  ],
  '탐색형': [
    'service-notice', 'buzz-booster', 'promo-banner', 'icon-promotion', 'all-ads',
    'recommended-cpa', 'cpc-instant', 'cpc-rolling', 'user-profile-banner',
    'hub-promotion', 'product', 'multi-mission', 'banner-promotion',
    'network-banner', 'page-total-reward', 'earning-history',
  ],
  '보상수집형': [
    'service-notice', 'cpc-instant', 'cpc-rolling', 'recommended-cpa', 'promo-banner',
    'icon-promotion', 'buzz-booster', 'user-profile-banner', 'all-ads',
    'hub-promotion', 'product', 'multi-mission', 'banner-promotion',
    'network-banner', 'page-total-reward', 'earning-history',
  ],
  '신규': [
    'service-notice', 'icon-promotion', 'promo-banner', 'cpc-instant', 'buzz-booster',
    'recommended-cpa', 'cpc-rolling', 'user-profile-banner', 'all-ads',
    'hub-promotion', 'product', 'multi-mission', 'banner-promotion',
    'network-banner', 'page-total-reward', 'earning-history',
  ],
};

export const SEGMENT_META: Record<UserSegment, { emoji: string; desc: string; color: string }> = {
  '루틴형':     { emoji: '🔄', desc: '4050 핵심, 매일 반복 참여',   color: '#6366f1' },
  '탐색형':     { emoji: '🔍', desc: '다양한 피처 탐색 성향',       color: '#0ea5e9' },
  '보상수집형': { emoji: '💰', desc: '포인트 단가 중심',            color: '#f59e0b' },
  '신규':       { emoji: '🌱', desc: '낮은 진입 장벽 필요',         color: '#22c55e' },
};

export const FLOATING_CTA_COPY: Record<UserState, { text: string; sub: string; icon: string }> = {
  'attendance-incomplete': { text: '출석체크 하고 포인트 받기',   sub: '오늘 출석 체크 안 했어요',     icon: '📅' },
  'luckybox-unopened':     { text: '럭키박스 지금 열어보기',     sub: '오늘의 럭키박스가 기다려요',   icon: '🎁' },
  'mission-one-left':      { text: '미션 1개만 더 완료하기',     sub: '완료하면 보너스 포인트 지급',   icon: '🎯' },
  'all-complete':          { text: '내일 다시 오면 보너스 대기중', sub: '오늘 모든 미션을 완료했어요',   icon: '🎉' },
  'new-user':              { text: '첫 포인트 받아보기',         sub: '간단한 미션으로 시작해요',       icon: '✨' },
};

export const USER_STATE_LABELS: Record<UserState, string> = {
  'attendance-incomplete': '출석체크 미완료',
  'luckybox-unopened':     '럭키박스 미오픈',
  'mission-one-left':      '미션 1개 남음',
  'all-complete':          '모든 피처 완료',
  'new-user':              '신규 유저',
};

export const CROSS_MODAL_EXAMPLES: CrossFeatureModalData[] = [
  { completedFeature: '럭키박스', nextFeature: '행운뽑기', rewardPreview: '최대 300P', difficulty: 'Medium' },
  { completedFeature: '행운뽑기', nextFeature: '미션팩',   rewardPreview: '최대 1,000P', difficulty: 'High' },
  { completedFeature: '럭키박스', nextFeature: '미션팩',   rewardPreview: '최대 500P',   difficulty: 'High' },
];

export const THEME_COLOR_PRESETS = [
  { name: 'Buzzvil Red', value: '#f55b4f' },
  { name: 'Blue',        value: '#3b82f6' },
  { name: 'Green',       value: '#22c55e' },
  { name: 'Purple',      value: '#8b5cf6' },
  { name: 'Orange',      value: '#f97316' },
  { name: 'Teal',        value: '#14b8a6' },
];

export const LAYOUT_TYPE_LABELS: Record<string, string> = {
  'basic-card':          '기본카드',
  'basic-card-carousel': '기본카드 캐러셀',
  'thumbnail-list':      '썸네일 목록',
  'mini-card-grid':      '미니카드 그리드',
  'mini-card-carousel':  '미니카드 캐러셀',
  'shopping':            '쇼핑',
  'shopping-carousel':   '쇼핑 캐러셀',
  'list':                '목록',
};
