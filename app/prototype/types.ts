export type SectionId =
  | 'service-notice'
  | 'user-profile-banner'
  | 'buzz-booster'
  | 'icon-promotion'
  | 'hub-promotion'
  | 'banner-promotion'
  | 'cpc-instant'
  | 'product'
  | 'multi-mission'
  | 'all-ads'
  | 'network-banner'
  | 'page-total-reward'
  | 'earning-history'
  | 'promo-banner'
  | 'recommended-cpa'
  | 'cpc-rolling';

export type LayoutType =
  | 'basic-card'           // 기본카드
  | 'basic-card-carousel'  // 기본카드 캐러셀
  | 'thumbnail-list'       // 썸네일 목록 (Card-1column)
  | 'mini-card-grid'       // 미니카드 그리드 (Card-2column)
  | 'mini-card-carousel'   // 미니카드 캐러셀 (Carousel)
  | 'shopping'             // 쇼핑
  | 'shopping-carousel'    // 쇼핑 캐러셀
  | 'list';                // 목록

export interface SectionConfig {
  id: SectionId;
  label: string;
  icon: string;
  enabled: boolean;
  description: string;
  layoutType?: LayoutType;
  sectionType?: string;   // PRD 섹션 타입명
}

export type HubTemplate = '기존' | 'New';

export type UserSegment = '루틴형' | '탐색형' | '보상수집형' | '신규';

export type UserState =
  | 'attendance-incomplete'
  | 'luckybox-unopened'
  | 'mission-one-left'
  | 'all-complete'
  | 'new-user';

export type ScreenId =
  | 'hub'                    // 메인 BenefitHub 허브
  | 'point-history'          // 적립내역 (포인트_히스토리)
  | 'naver-ad-detail'        // 네이버 광고상품 상세
  | 'shopping-detail'        // 쇼핑 상세페이지
  | 'ad-list-detail'         // 상세 리스트형 (광고 섹션 상세)
  | 'buzz-booster'           // 버즈부스터 (출석체크)
  | 'interstitial'           // 인터스티셜 (모달+광고)
  | 'bridge-page'            // 브릿지 페이지 (광고 랜딩)
  | 'premium-ua'             // Featured Premium UA (웹뷰)
  | 'daily-reward'           // 오늘의 선물 상자 (주간 보너스)
  | 'lucky-draw';            // 행운뽑기 (가챠폰)

export type ThemeMode = 'light' | 'dark';

export interface ThemeConfig {
  mode: ThemeMode;
  primaryColor: string;     // 퍼블리셔별 커스텀 컬러
  showNavBar: boolean;      // 네비게이션바 ON/OFF
  showEarningHistory: boolean;
}

export interface CrossFeatureModalData {
  completedFeature: string;
  nextFeature: string;
  rewardPreview: string;
  difficulty: 'Low' | 'Medium' | 'High';
}
