'use client';
import { ScreenId } from '../types';

/* 각 상세 화면의 Figma 이미지 경로 (PRD 파일 기준)
   Figma 이미지가 없는 동안은 코드 기반 목업 사용,
   이미지 확보 후 교체 */

interface DetailScreenProps {
  screenId: ScreenId;
  onBack: () => void;
  onNavigate?: (screen: ScreenId) => void;
}

export function DetailScreen({ screenId, onBack, onNavigate }: DetailScreenProps) {
  switch (screenId) {
    case 'point-history':
      return <PointHistoryScreen onBack={onBack} onNavigate={onNavigate} />;
    case 'naver-ad-detail':
      return <NaverAdDetailScreen onBack={onBack} />;
    case 'shopping-detail':
      return <ShoppingDetailScreen onBack={onBack} />;
    case 'ad-list-detail':
      return <AdListDetailScreen onBack={onBack} />;
    case 'buzz-booster':
      return <BuzzBoosterDetailScreen onBack={onBack} />;
    case 'interstitial':
      return <InterstitialScreen onBack={onBack} onNavigate={onNavigate} />;
    case 'bridge-page':
      return <BridgePageScreen onBack={onBack} />;
    case 'premium-ua':
      return <PremiumUAScreen onBack={onBack} />;
    case 'daily-reward':
      return <DailyRewardScreen onBack={onBack} />;
    case 'lucky-draw':
      return <LuckyDrawScreen onBack={onBack} />;
    default:
      return null;
  }
}

/* ──────────────────────────────────────────── */
/* 공통 컴포넌트                                  */
/* ──────────────────────────────────────────── */

function ScreenNavBar({ title, onBack, rightIcon }: { title: string; onBack: () => void; rightIcon?: React.ReactNode }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', padding: '10px 16px',
      backgroundColor: '#fff', borderBottom: '1px solid #F3F4F6',
      position: 'sticky', top: 0, zIndex: 10,
    }}>
      <button onClick={onBack} style={{
        background: 'none', border: 'none', cursor: 'pointer',
        fontSize: 20, color: '#18181B', padding: 0, width: 32,
      }}>‹</button>
      <span style={{ flex: 1, textAlign: 'center', fontSize: 16, fontWeight: 600, color: '#18181B' }}>
        {title}
      </span>
      <div style={{ width: 32 }}>{rightIcon}</div>
    </div>
  );
}

function FilterChips({ items, active }: { items: string[]; active: string }) {
  return (
    <div style={{ display: 'flex', gap: 8, padding: '12px 16px', overflowX: 'auto' }}>
      {items.map(item => (
        <span key={item} style={{
          borderRadius: 9999, padding: '6px 14px', fontSize: 13, fontWeight: item === active ? 600 : 500,
          backgroundColor: item === active ? '#18181B' : '#F3F4F6',
          color: item === active ? '#fff' : '#18181B',
          whiteSpace: 'nowrap', flexShrink: 0,
        }}>{item}</span>
      ))}
    </div>
  );
}

function CampaignRowIcon({ title, subtitle, points, onClick }: {
  title: string; subtitle: string; points: string; onClick?: () => void;
}) {
  return (
    <div onClick={onClick} style={{
      display: 'flex', alignItems: 'center', gap: 12, padding: '10px 16px',
      cursor: onClick ? 'pointer' : 'default',
      borderBottom: '1px solid #F3F4F6',
    }}>
      <div style={{
        width: 48, height: 48, borderRadius: 12,
        backgroundColor: '#E8F0FE', flexShrink: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 18, color: '#3B82F6',
      }}>📱</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ fontSize: 14, fontWeight: 600, color: '#18181B', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{title}</p>
        <p style={{ fontSize: 12, color: '#A1A1AA', marginTop: 2 }}>{subtitle}</p>
      </div>
      <span style={{
        borderRadius: 100, padding: '4px 10px',
        backgroundColor: '#3B82F6', color: '#fff',
        fontSize: 13, fontWeight: 700, flexShrink: 0,
      }}>{points}</span>
    </div>
  );
}

function ScreenCTA({ text, onClick }: { text: string; onClick?: () => void }) {
  return (
    <div style={{ padding: '12px 16px', position: 'sticky', bottom: 0, backgroundColor: '#fff' }}>
      <button onClick={onClick} style={{
        width: '100%', borderRadius: 12, padding: '14px 0',
        backgroundColor: '#f55b4f', color: '#fff',
        fontSize: 16, fontWeight: 700, border: 'none', cursor: 'pointer',
      }}>{text}</button>
    </div>
  );
}

/* ──────────────────────────────────────────── */
/* 1. 포인트 히스토리                              */
/* ──────────────────────────────────────────── */

function PointHistoryScreen({ onBack, onNavigate }: { onBack: () => void; onNavigate?: (s: ScreenId) => void }) {
  const historyItems = [
    { title: '피드 방문 리워드', time: '2024.03.15 14:23', points: '+5P' },
    { title: 'CPC 광고 참여', time: '2024.03.15 14:20', points: '+10P' },
    { title: '출석체크 보상', time: '2024.03.15 09:01', points: '+30P' },
    { title: '럭키박스 오픈', time: '2024.03.14 18:45', points: '+100P' },
    { title: '멀티미션 완료 보상', time: '2024.03.14 15:30', points: '+500P' },
    { title: 'CPC 광고 참여', time: '2024.03.14 12:10', points: '+7P' },
    { title: '쇼핑 적립', time: '2024.03.13 20:15', points: '+2,500P' },
    { title: '피드 방문 리워드', time: '2024.03.13 16:40', points: '+5P' },
  ];

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: '#fff' }}>
      <ScreenNavBar title="적립 내역" onBack={onBack} />

      {/* 월별 요약 */}
      <div style={{ padding: '20px 16px', backgroundColor: '#F8F9FA', textAlign: 'center' }}>
        <p style={{ fontSize: 13, color: '#A1A1AA' }}>3월 받은 리워드</p>
        <p style={{ fontSize: 28, fontWeight: 800, color: '#18181B', marginTop: 4 }}>1,213,213 P</p>
      </div>

      {/* 포인트 더 받기 CTA */}
      <div style={{ padding: '12px 16px' }}>
        <button
          onClick={() => onNavigate?.('hub')}
          style={{
            width: '100%', borderRadius: 8, padding: '10px 0',
            backgroundColor: '#FEF3C7', color: '#D97706',
            fontSize: 13, fontWeight: 600, border: 'none', cursor: 'pointer',
          }}
        >포인트 더 받으려면? →</button>
      </div>

      {/* 히스토리 리스트 */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {historyItems.map((item, i) => (
          <div key={i} style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            padding: '14px 16px', borderBottom: '1px solid #F3F4F6',
          }}>
            <div>
              <p style={{ fontSize: 14, fontWeight: 600, color: '#18181B' }}>{item.title}</p>
              <p style={{ fontSize: 11, color: '#A1A1AA', marginTop: 2 }}>{item.time}</p>
            </div>
            <span style={{ fontSize: 14, fontWeight: 700, color: '#3B82F6' }}>{item.points}</span>
          </div>
        ))}
      </div>

      {/* 하단 CS */}
      <div style={{ padding: '16px', borderTop: '1px solid #F3F4F6', textAlign: 'center' }}>
        <button style={{
          fontSize: 13, color: '#A1A1AA', background: 'none', border: '1px solid #E5E7EB',
          borderRadius: 8, padding: '8px 16px', cursor: 'pointer',
        }}>이용 문의</button>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────── */
/* 2. 네이버 광고상품 상세                          */
/* ──────────────────────────────────────────── */

function NaverAdDetailScreen({ onBack }: { onBack: () => void }) {
  const campaigns = [
    { title: '네이버 플레이스 방문', subtitle: '플레이스 저장하기', points: '7P' },
    { title: '네이버 블로그 구독', subtitle: '블로그 팔로우하기', points: '10P' },
    { title: '네이버 카페 가입', subtitle: '카페 가입하기', points: '8P' },
    { title: '네이버 쇼핑 방문', subtitle: '상품 찜하기', points: '7P' },
    { title: '네이버 TV 시청', subtitle: '영상 시청하기', points: '10P' },
    { title: '네이버 뉴스 읽기', subtitle: '기사 읽기', points: '5P' },
    { title: '네이버 지도 리뷰', subtitle: '리뷰 작성하기', points: '15P' },
  ];

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: '#fff' }}>
      <ScreenNavBar title="오늘의 선착순 미션" onBack={onBack} />

      {/* 헤더 배너 */}
      <div style={{
        padding: '16px', backgroundColor: '#E8F4FD',
        textAlign: 'center',
      }}>
        <p style={{ fontSize: 18, fontWeight: 700, color: '#18181B' }}>핫플 저장하고 포인트 받아요</p>
        <p style={{ fontSize: 13, color: '#52525B', marginTop: 4 }}>네이버 플레이스 미션에 참여해보세요</p>
      </div>

      <FilterChips items={['전체', 'SNS', '콘텐츠', '참여미션']} active="전체" />

      <div style={{ flex: 1, overflowY: 'auto' }}>
        {campaigns.map((c, i) => (
          <CampaignRowIcon key={i} title={c.title} subtitle={c.subtitle} points={c.points} />
        ))}
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────── */
/* 3. 쇼핑 상세페이지                              */
/* ──────────────────────────────────────────── */

function ShoppingDetailScreen({ onBack }: { onBack: () => void }) {
  const products = [
    { name: '라인바싸 탄산수 500ml 40입', discount: '12%', price: '8,500원', reward: '2,500P' },
    { name: '오뚜기 진라면 순한맛 20봉', discount: '15%', price: '12,900원', reward: '1,800P' },
    { name: '클리오 킬커버 쿠션 파운데이션', discount: '20%', price: '24,900원', reward: '3,200P' },
    { name: '무선 블루투스 이어폰 5.3', discount: '35%', price: '19,900원', reward: '2,100P' },
    { name: '유기농 아보카도 오일 500ml', discount: '10%', price: '15,800원', reward: '1,500P' },
    { name: '초경량 접이식 우산 자동', discount: '25%', price: '9,900원', reward: '900P' },
  ];

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: '#fff' }}>
      <ScreenNavBar title="보너스 받는 쇼핑 큐레이션" onBack={onBack} />

      <FilterChips items={['전체', '뷰티', '생활용품', '전자상품', '식품', '쇼핑미션']} active="전체" />

      <div style={{ flex: 1, overflowY: 'auto', padding: '0 12px 16px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {products.map((p, i) => (
            <div key={i} style={{
              borderRadius: 12, border: '1px solid #F3F4F6', overflow: 'hidden',
            }}>
              {/* 상품 이미지 */}
              <div style={{
                height: 140, backgroundColor: '#F8F9FA',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <span style={{ fontSize: 32, opacity: 0.3 }}>🛍️</span>
              </div>
              <div style={{ padding: '10px 10px 12px' }}>
                <p style={{ fontSize: 12, color: '#18181B', fontWeight: 500, lineHeight: '16px',
                  overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' as const,
                }}>{p.name}</p>
                <div style={{ marginTop: 6, display: 'flex', alignItems: 'baseline', gap: 4 }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: '#EF4444' }}>{p.discount}</span>
                  <span style={{ fontSize: 14, fontWeight: 700, color: '#18181B' }}>{p.price}</span>
                </div>
                <span style={{
                  display: 'inline-block', marginTop: 6,
                  borderRadius: 100, padding: '3px 8px',
                  backgroundColor: '#3B82F6', color: '#fff',
                  fontSize: 12, fontWeight: 700,
                }}>{p.reward} 적립</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────── */
/* 4. 상세 리스트형 (광고 섹션)                      */
/* ──────────────────────────────────────────── */

function AdListDetailScreen({ onBack }: { onBack: () => void }) {
  const campaigns = [
    { title: '우리은행 인스타그램', subtitle: '인스타 팔로우하기', points: '100P' },
    { title: '삼성카드 페이스북', subtitle: '좋아요 누르기', points: '80P' },
    { title: '신한은행 앱 설치', subtitle: '앱 설치 후 가입', points: '500P' },
    { title: 'KB국민카드 이벤트', subtitle: '이벤트 참여하기', points: '200P' },
    { title: '카카오뱅크 친구초대', subtitle: '친구 초대하기', points: '1,000P' },
    { title: '토스 행운퀴즈', subtitle: '퀴즈 참여하기', points: '50P' },
    { title: 'NH농협은행 적금', subtitle: '적금 가입하기', points: '3,000P' },
  ];

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: '#fff' }}>
      <ScreenNavBar title="내게 맞는 보험 찾기" onBack={onBack} />

      <FilterChips items={['전체', 'SNS', '콘텐츠', '참여미션']} active="전체" />

      <div style={{ flex: 1, overflowY: 'auto' }}>
        {campaigns.map((c, i) => (
          <CampaignRowIcon key={i} title={c.title} subtitle={c.subtitle} points={c.points} />
        ))}
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────── */
/* 5. 버즈부스터 (출석체크)                          */
/* ──────────────────────────────────────────── */

function BuzzBoosterDetailScreen({ onBack }: { onBack: () => void }) {
  const days = ['월', '화', '수', '목', '금', '토', '일'];
  const dates = [
    { day: 26, checked: true }, { day: 27, checked: true }, { day: 28, checked: true },
    { day: 29, checked: true }, { day: 30, checked: false }, { day: 31, checked: false },
    { day: 1, checked: false, today: true }, { day: 2, checked: false }, { day: 3, checked: false },
    { day: 4, checked: false }, { day: 5, checked: false },
  ];

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: '#fff' }}>
      <ScreenNavBar title="출석체크" onBack={onBack} />

      {/* 헤더 배너 */}
      <div style={{
        padding: '24px 16px', textAlign: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: '#fff',
      }}>
        <p style={{ fontSize: 14, fontWeight: 500, opacity: 0.9 }}>매일매일 출석하고</p>
        <p style={{ fontSize: 26, fontWeight: 800, marginTop: 4 }}>포인트 팡팡</p>
        <p style={{ fontSize: 12, marginTop: 8, opacity: 0.7 }}>
          매일 출석체크하면 포인트가 팡팡!<br/>숨겨진 히든 리워드도 찾아보세요
        </p>
        <p style={{ fontSize: 11, marginTop: 12, opacity: 0.6 }}>
          참여기간: 2024.03.01 - 03.31
        </p>
      </div>

      {/* 연속출석 배지 */}
      <div style={{ padding: '12px 16px', backgroundColor: '#FEF3C7', textAlign: 'center' }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: '#D97706' }}>
          🔥 연속 출석 4일차
        </span>
      </div>

      {/* 캘린더 */}
      <div style={{ padding: '16px', flex: 1, overflowY: 'auto' }}>
        {/* 요일 헤더 */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, textAlign: 'center', marginBottom: 8 }}>
          {days.map(d => (
            <span key={d} style={{ fontSize: 11, color: '#A1A1AA', fontWeight: 500 }}>{d}</span>
          ))}
        </div>
        {/* 날짜 그리드 */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4 }}>
          {/* 빈 셀 (26일이 월요일이라 가정) */}
          {dates.map((d, i) => (
            <div key={i} style={{
              aspectRatio: '1', borderRadius: 8,
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              backgroundColor: d.checked ? '#EEF2FF' : (d.today ? '#FEF3C7' : '#F8F9FA'),
              border: d.today ? '2px solid #F59E0B' : 'none',
              position: 'relative',
            }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: d.checked ? '#6366F1' : '#18181B' }}>
                {d.day}
              </span>
              {d.checked && <span style={{ fontSize: 10, marginTop: 1 }}>✓</span>}
              {d.today && <span style={{ fontSize: 8, color: '#D97706', fontWeight: 700, marginTop: 1 }}>오늘</span>}
            </div>
          ))}
        </div>

        {/* 비밀 리워드 카드 */}
        <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[{ days: 3, title: '3일 연속 출석 비밀 리워드', status: '조금만 더 힘내요!' },
            { days: 8, title: '8일 연속 출석 비밀 리워드', status: '조금만 더 힘내요!' }].map((r, i) => (
            <div key={i} style={{
              borderRadius: 12, border: '1px solid #E5E7EB', padding: '14px 16px',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <div>
                <p style={{ fontSize: 14, fontWeight: 600, color: '#18181B' }}>{r.title}</p>
                <p style={{ fontSize: 12, color: '#A1A1AA', marginTop: 2 }}>{r.status}</p>
              </div>
              <span style={{ fontSize: 20 }}>🎁</span>
            </div>
          ))}
        </div>
      </div>

      <ScreenCTA text="출석하기" />
    </div>
  );
}

/* ──────────────────────────────────────────── */
/* 6. 인터스티셜                                  */
/* ──────────────────────────────────────────── */

function InterstitialScreen({ onBack, onNavigate }: { onBack: () => void; onNavigate?: (s: ScreenId) => void }) {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: '#fff', position: 'relative' }}>
      <ScreenNavBar title="베네핏 허브" onBack={onBack} />

      {/* 메인 콘텐츠 (허브와 비슷) */}
      <div style={{ flex: 1, overflowY: 'auto', backgroundColor: '#F3F4F6' }}>
        <div style={{ padding: '8px 12px' }}>
          <img src="/figma-sections/icon-buttons.png" alt="아이콘 버튼" className="w-full" style={{ display: 'block' }} draggable={false} />
        </div>
        <div style={{ padding: '4px 12px' }}>
          <img src="/figma-sections/banner-event.png" alt="이벤트 배너" className="w-full rounded-xl" style={{ display: 'block' }} draggable={false} />
        </div>
      </div>

      {/* 인터스티셜 모달 오버레이 */}
      <div style={{
        position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)',
        display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
        zIndex: 20, padding: 24,
      }}>
        {/* 모달 카드 */}
        <div style={{
          backgroundColor: '#fff', borderRadius: 16, width: '100%', maxWidth: 320,
          overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        }}>
          {/* 광고 이미지 영역 */}
          <div style={{
            height: 160, backgroundColor: '#E8F0FE',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{ fontSize: 40, opacity: 0.3 }}>📱</span>
          </div>

          <div style={{ padding: '16px 20px' }}>
            <p style={{ fontSize: 16, fontWeight: 700, color: '#18181B' }}>타이틀에 주요 내용 입력하기</p>
            <p style={{ fontSize: 13, color: '#52525B', marginTop: 6 }}>상세내용 입력하기 max. 2줄</p>

            {/* 혜택 리스트 */}
            <div style={{ marginTop: 12 }}>
              {['더 많은 혜택 확인하기', '더 많은 혜택 확인하기', '더 많은 혜택 확인하기'].map((t, i) => (
                <div key={i} style={{
                  padding: '8px 0', borderBottom: i < 2 ? '1px solid #F3F4F6' : 'none',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                }}>
                  <span style={{ fontSize: 13, color: '#52525B' }}>{t}</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: '#3B82F6' }}>100P</span>
                </div>
              ))}
            </div>

            <button
              onClick={onBack}
              style={{
                width: '100%', marginTop: 16, borderRadius: 10, padding: '12px 0',
                backgroundColor: '#f55b4f', color: '#fff',
                fontSize: 15, fontWeight: 700, border: 'none', cursor: 'pointer',
              }}
            >확인</button>
          </div>
        </div>

        {/* 닫기 버튼 */}
        <button onClick={onBack} style={{
          marginTop: 16, background: 'none', border: 'none', cursor: 'pointer',
          color: 'rgba(255,255,255,0.8)', fontSize: 14,
        }}>닫기 ✕</button>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────── */
/* 7. 브릿지 페이지 (광고 랜딩)                     */
/* ──────────────────────────────────────────── */

function BridgePageScreen({ onBack }: { onBack: () => void }) {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: '#fff' }}>
      <ScreenNavBar title="광고 캠페인" onBack={onBack} />

      {/* 헤더 이미지 */}
      <div style={{
        height: 180, backgroundColor: '#E8F0FE',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <span style={{ fontSize: 48, opacity: 0.3 }}>🖼️</span>
      </div>

      {/* 본문 */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '20px 16px' }}>
        <p style={{ fontSize: 20, fontWeight: 700, color: '#18181B', lineHeight: '28px' }}>
          광고 캠페인 타이틀<br/>광고 캠페인 100P 받아요
        </p>
        <p style={{ fontSize: 14, color: '#52525B', marginTop: 12, lineHeight: '22px' }}>
          광고 캠페인 관련 상세 설명이 여기에 표시됩니다. 참여 방법과 보상에 대한 안내를 확인해보세요.
        </p>

        {/* 유의사항 */}
        <div style={{ marginTop: 24, padding: 16, backgroundColor: '#F8F9FA', borderRadius: 8 }}>
          <p style={{ fontSize: 13, fontWeight: 600, color: '#18181B', marginBottom: 8 }}>유의사항</p>
          <ul style={{ fontSize: 12, color: '#71717A', lineHeight: '20px', paddingLeft: 16, margin: 0 }}>
            <li>프로모션 참여 조건을 확인해주세요</li>
            <li>보상은 참여 완료 후 24시간 이내 지급됩니다</li>
            <li>중복 참여는 불가합니다</li>
          </ul>
        </div>
      </div>

      <ScreenCTA text="1,200P 받기" />
    </div>
  );
}

/* ──────────────────────────────────────────── */
/* 8. Featured Premium UA (웹뷰)                 */
/* ──────────────────────────────────────────── */

function PremiumUAScreen({ onBack }: { onBack: () => void }) {
  const missions = [
    { name: '고양이스낵바', type: '시뮬레이션 게임', reward: '4,000P', total: '12,000P', progress: 40 },
    { name: '드래곤 엠파이어', type: '전략 RPG', reward: '2,500P', total: '8,000P', progress: 65 },
    { name: '아이들 히어로즈', type: '수집형 RPG', reward: '1,800P', total: '6,000P', progress: 20 },
    { name: '머지 퍼즐', type: '퍼즐 게임', reward: '1,200P', total: '4,000P', progress: 80 },
  ];

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: '#fff' }}>
      {/* 헤더 이미지 (웹뷰 스타일) */}
      <div style={{
        height: 200,
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
        display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
        padding: '16px',
        position: 'relative',
      }}>
        <button onClick={onBack} style={{
          position: 'absolute', top: 12, left: 12,
          background: 'rgba(0,0,0,0.3)', border: 'none', borderRadius: '50%',
          width: 32, height: 32, color: '#fff', fontSize: 18, cursor: 'pointer',
        }}>‹</button>
        <span style={{
          fontSize: 10, fontWeight: 600, color: '#A78BFA', backgroundColor: 'rgba(139,92,246,0.2)',
          padding: '3px 8px', borderRadius: 4, alignSelf: 'flex-start',
        }}>출석체크 ✓</span>
        <p style={{ fontSize: 22, fontWeight: 800, color: '#fff', marginTop: 8 }}>레전드 퀘스트</p>
        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', marginTop: 4 }}>미션을 클리어하고 전설적인 보상을!</p>
      </div>

      {/* 탭 */}
      <div style={{ display: 'flex', borderBottom: '2px solid #F3F4F6' }}>
        {['진행중인 멀티미션', '더 보기'].map((tab, i) => (
          <button key={tab} style={{
            flex: 1, padding: '12px 0', fontSize: 14, fontWeight: i === 0 ? 600 : 400,
            color: i === 0 ? '#18181B' : '#A1A1AA',
            borderBottom: i === 0 ? '2px solid #18181B' : 'none',
            background: 'none', border: 'none', cursor: 'pointer',
          }}>{tab}</button>
        ))}
      </div>

      {/* 미션 카드 리스트 */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '12px 16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <p style={{ fontSize: 16, fontWeight: 700, color: '#18181B' }}>전체 멀티미션</p>
          <span style={{ fontSize: 12, color: '#A1A1AA' }}>인기순 ▾</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {missions.map((m, i) => (
            <div key={i} style={{
              borderRadius: 12, border: '1px solid #E5E7EB', padding: 12,
              display: 'flex', gap: 12, alignItems: 'center',
            }}>
              {/* 게임 아이콘 */}
              <div style={{
                width: 56, height: 56, borderRadius: 12,
                background: `hsl(${i * 60 + 200}, 60%, 90%)`,
                flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 24,
              }}>{['🐱', '🐉', '⚔️', '🧩'][i]}</div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: 14, fontWeight: 700, color: '#18181B' }}>{m.name}</p>
                <p style={{ fontSize: 12, color: '#A1A1AA', marginTop: 2 }}>{m.type}</p>
                {/* 프로그레스 */}
                <div style={{ marginTop: 6, height: 4, backgroundColor: '#F3F4F6', borderRadius: 2, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${m.progress}%`, backgroundColor: '#3B82F6', borderRadius: 2 }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
                  <span style={{ fontSize: 11, color: '#A1A1AA' }}>{m.reward} / {m.total}</span>
                  <span style={{ fontSize: 11, fontWeight: 600, color: '#3B82F6' }}>{m.progress}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* iOS 브라우저 바 */}
      <div style={{
        padding: '8px 16px', borderTop: '1px solid #E5E7EB',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20,
        backgroundColor: '#F8F9FA',
      }}>
        <span style={{ fontSize: 14, color: '#A1A1AA' }}>◁</span>
        <span style={{ fontSize: 14, color: '#A1A1AA' }}>▷</span>
        <span style={{ fontSize: 14, color: '#A1A1AA' }}>⬆</span>
        <span style={{ fontSize: 14, color: '#A1A1AA' }}>☐</span>
        <span style={{ fontSize: 14, color: '#A1A1AA' }}>⊡</span>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────── */
/* 9. 오늘의 선물 상자 (주간 보너스)                 */
/* ──────────────────────────────────────────── */

function DailyRewardScreen({ onBack }: { onBack: () => void }) {
  const completedCount = 2;
  const totalRequired = 5;
  const bonusAds = [
    { brand: '카카오뱅크', desc: '혜택 좋은 신용카드', sub: '잘 쓰면 현금 돌려받는', color: '#FEE500' },
    { brand: '토스뱅크', desc: '이달의 캐시백 이벤트 TOP10', sub: '환급이벤트 조건에 맞는 카드찾기', color: '#3182F6' },
  ];

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: '#F0F4FF' }}>
      {/* 상단 뒤로가기 */}
      <div style={{ padding: '12px 16px', backgroundColor: '#F0F4FF' }}>
        <button onClick={onBack} style={{
          background: 'none', border: 'none', cursor: 'pointer',
          fontSize: 22, color: '#18181B', padding: 0,
        }}>‹</button>
      </div>

      <div style={{ flex: 1, overflowY: 'auto' }}>
        {/* 타이틀 */}
        <div style={{ padding: '0 20px 20px' }}>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: '#18181B', margin: 0 }}>오늘의 선물 상자</h1>
        </div>

        {/* 선물 상자 카드 */}
        <div style={{
          margin: '0 16px', borderRadius: 20, backgroundColor: '#E8EEFF',
          padding: '32px 20px', textAlign: 'center',
        }}>
          {/* 선물 아이콘 */}
          <div style={{ fontSize: 72, lineHeight: 1, marginBottom: 24 }}>🎁</div>

          {/* CTA 버튼 */}
          <button style={{
            width: '100%', maxWidth: 260, borderRadius: 14, padding: '16px 0',
            backgroundColor: '#4B7BF5', color: '#fff',
            fontSize: 16, fontWeight: 700, border: 'none', cursor: 'pointer',
          }}>
            광고보고 선물상자 열기
          </button>
        </div>

        {/* 보너스 선물상자 프로그레스 */}
        <div style={{
          margin: '16px 16px 0', borderRadius: 20, backgroundColor: '#fff',
          padding: '20px',
        }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 16 }}>
            <span style={{ fontSize: 16, fontWeight: 700, color: '#18181B' }}>보너스 선물상자</span>
            <span style={{ fontSize: 14, color: '#A1A1AA' }}>{totalRequired - completedCount}개 더 열면</span>
          </div>

          {/* 체크마크 프로그레스 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {Array.from({ length: totalRequired }).map((_, i) => (
              <div key={i} style={{
                width: 44, height: 44, borderRadius: 12,
                backgroundColor: i < completedCount ? '#E8EEFF' : '#F3F4F6',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: i < completedCount ? '2px solid #4B7BF5' : '2px solid #E5E7EB',
              }}>
                {i < completedCount ? (
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M4 9.5L7.5 13L14 5" stroke="#4B7BF5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M4 9.5L7.5 13L14 5" stroke="#D1D5DB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </div>
            ))}
            {/* 보너스 선물 아이콘 */}
            <div style={{
              width: 44, height: 44, borderRadius: 12,
              backgroundColor: '#FFF7E6', border: '2px solid #FBBF24',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 20,
            }}>🎁</div>
          </div>
        </div>

        {/* 보너스 적립 섹션 */}
        <div style={{ padding: '24px 16px 16px' }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: '#18181B', margin: '0 0 12px 4px' }}>보너스 적립</h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {bonusAds.map((ad, i) => (
              <div key={i} style={{
                borderRadius: 16, backgroundColor: '#fff', overflow: 'hidden',
                display: 'flex', gap: 12, padding: 14,
                border: '1px solid #F3F4F6',
              }}>
                {/* 좌: 텍스트 영역 */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: 11, color: '#A1A1AA', marginBottom: 4 }}>잘 쓰면 현금 돌려받는</p>
                  <p style={{ fontSize: 15, fontWeight: 700, color: '#18181B', lineHeight: '20px' }}>
                    {ad.brand}<br/>{ad.desc}
                  </p>
                </div>
                {/* 우: 미니 카드 프리뷰 */}
                <div style={{
                  width: 100, height: 80, borderRadius: 10,
                  backgroundColor: i === 0 ? '#FFF9E6' : '#EFF6FF',
                  flexShrink: 0, display: 'flex', flexDirection: 'column',
                  alignItems: 'center', justifyContent: 'center', gap: 4,
                  padding: 8,
                }}>
                  <span style={{ fontSize: 9, color: '#71717A', textAlign: 'center', lineHeight: '12px' }}>{ad.sub}</span>
                  <div style={{
                    width: '100%', height: 4, backgroundColor: '#E5E7EB', borderRadius: 2, marginTop: 4,
                  }}>
                    <div style={{
                      height: '100%', width: '60%', backgroundColor: i === 0 ? '#FBBF24' : '#3B82F6', borderRadius: 2,
                    }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────── */
/* 행운뽑기 (가챠폰)                              */
/* ──────────────────────────────────────────── */

const CAPSULE_COLORS = [
  '#EF4444', '#3B82F6', '#22C55E', '#F472B6',
  '#F59E0B', '#8B5CF6', '#06B6D4', '#FB923C',
  '#A3E635', '#F43F5E',
];

function LuckyDrawScreen({ onBack }: { onBack: () => void }) {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: 'linear-gradient(180deg, #DBEAFE 0%, #EFF6FF 40%, #F8FAFC 100%)' }}>
      {/* 헤더 */}
      <div style={{ display: 'flex', alignItems: 'center', padding: '12px 16px', gap: 8 }}>
        <button onClick={onBack} style={{
          background: 'none', border: 'none', cursor: 'pointer',
          fontSize: 22, color: '#18181B', padding: 0,
        }}>‹</button>
        <span style={{ flex: 1, textAlign: 'center', fontSize: 16, fontWeight: 700, color: '#18181B' }}>행운뽑기</span>
        <div style={{ width: 22 }} />
      </div>

      <div style={{ flex: 1, overflowY: 'auto' }}>
        {/* 중간재화 모으기 배지 */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 20 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            backgroundColor: '#FEF3C7', borderRadius: 20, padding: '6px 14px',
          }}>
            <span style={{ fontSize: 14 }}>🟡</span>
            <span style={{ fontSize: 13, fontWeight: 600, color: '#92400E' }}>{'{중간재화}'} 모으기</span>
          </div>
        </div>

        {/* 가챠폰 머신 */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 20 }}>
          <div style={{ position: 'relative', width: 220, height: 240 }}>
            {/* 유리 돔 외곽 링 */}
            <div style={{
              position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
              width: 200, height: 200, borderRadius: '50%',
              border: '6px solid #93C5FD',
              backgroundColor: '#fff',
              overflow: 'hidden',
            }}>
              {/* 캡슐 볼들 */}
              <div style={{
                position: 'absolute', bottom: 10, left: 10, right: 10, top: 30,
                display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center', alignContent: 'end',
              }}>
                {CAPSULE_COLORS.map((color, i) => (
                  <div key={i} style={{
                    width: i % 3 === 0 ? 38 : 34,
                    height: i % 3 === 0 ? 38 : 34,
                    borderRadius: '50%',
                    background: `radial-gradient(circle at 35% 35%, ${color}dd, ${color})`,
                    boxShadow: `inset -3px -3px 6px rgba(0,0,0,0.15), inset 3px 3px 6px rgba(255,255,255,0.3)`,
                    flexShrink: 0,
                  }} />
                ))}
              </div>
            </div>

            {/* 머신 받침대 */}
            <div style={{
              position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)',
              width: 140, height: 56, borderRadius: '8px 8px 16px 16px',
              background: 'linear-gradient(180deg, #E2E8F0 0%, #CBD5E1 100%)',
              border: '2px solid #94A3B8',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {/* 배출구 */}
              <div style={{
                width: 50, height: 22, borderRadius: 6,
                backgroundColor: '#475569',
                border: '2px solid #334155',
              }} />
            </div>
          </div>
        </div>

        {/* 티켓 카운트 */}
        <div style={{ textAlign: 'center', marginBottom: 12 }}>
          <span style={{ fontSize: 20 }}>🎫</span>
          <span style={{ fontSize: 15, fontWeight: 600, color: '#3F3F46', marginLeft: 4 }}>: 0개</span>
        </div>

        {/* 최근 당첨 알림 */}
        <div style={{ textAlign: 'center', marginBottom: 20 }}>
          <span style={{ fontSize: 12, color: '#71717A' }}>
            🐯 *** <strong style={{ color: '#2563EB' }}>100P 당첨</strong> 3시간 전
          </span>
        </div>

        {/* CTA 버튼 */}
        <div style={{ padding: '0 24px', marginBottom: 24 }}>
          <button style={{
            width: '100%', padding: '16px 0', borderRadius: 14,
            backgroundColor: '#3B82F6', color: '#fff',
            fontSize: 16, fontWeight: 700, border: 'none', cursor: 'pointer',
          }}>
            행운 리워드 뽑기
          </button>
        </div>

        {/* 하단 쇼핑 배너 */}
        <div style={{
          margin: '0 16px 16px', borderRadius: 16, overflow: 'hidden',
          background: 'linear-gradient(135deg, #F3F4F6 0%, #E5E7EB 100%)',
          padding: '16px 20px',
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: 11, color: '#6B7280', marginBottom: 2 }}>첫 구매시 인기브랜드</p>
            <p style={{ fontSize: 22, fontWeight: 800, color: '#18181B' }}>100<span style={{ fontSize: 14 }}>원~</span></p>
          </div>
          {/* 미니 상품 썸네일 */}
          <div style={{ display: 'flex', gap: 6 }}>
            {['#FECACA', '#BFDBFE', '#D9F99D'].map((bg, i) => (
              <div key={i} style={{
                width: 40, height: 40, borderRadius: 8,
                backgroundColor: bg, border: '1px solid #E5E7EB',
              }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
