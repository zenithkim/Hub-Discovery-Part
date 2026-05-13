'use client';
import { useState } from 'react';

const CPA_ADS = [
  { icon: '🗺️', iconBg: '#FFF3E0', title: '[선착순] 주변 맛소찾기',            desc: '미션 완료하면', points: '7P',     pointColor: '#E65100' },
  { icon: '☕',  iconBg: '#EFEBE9', title: '[멀티미션] 냠냠카페',              desc: '미션 완료하면', points: '3,100P', pointColor: '#4E342E' },
  { icon: '🏦', iconBg: '#E3F2FD', title: '케이뱅크 최초 회원가입',            desc: '미션 완료하면', points: '1,400P', pointColor: '#0D47A1' },
  { icon: '🛡️', iconBg: '#E8F5E9', title: '상담 한 번으로 보험 한눈에 정리',    desc: '미션 완료하면', points: '1,500P', pointColor: '#1B5E20' },
  { icon: '🎮', iconBg: '#F3E5F5', title: '[글로벌] Solitaire Grand Harvest', desc: '미션 완료하면', points: '19,000P', pointColor: '#4A148C' },
];

export function RecommendedCPASection() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="px-4 py-2">
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
        {/* 헤더 */}
        <div className="px-4 pt-4 pb-2">
          <p className="text-[11px] text-gray-400 mb-0.5">아래 추천 광고 중</p>
          <p className="text-[14px] font-bold text-gray-900">
            <span className="text-[#f55b4f]">1개만 클릭</span>해도 포인트 받아요!
          </p>
        </div>

        {/* 광고 리스트 */}
        <div>
          {CPA_ADS.map((ad, i) => (
            <button
              key={i}
              onClick={(e) => { e.stopPropagation(); setVisible(false); }}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 active:bg-gray-100 transition-colors text-left border-t border-gray-50"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: ad.iconBg }}
              >
                <span className="text-lg">{ad.icon}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-medium text-gray-900 truncate">{ad.title}</p>
                <p className="text-[10px] text-gray-400 mt-0.5">{ad.desc}</p>
              </div>
              <span
                className="text-[11px] font-bold px-2.5 py-1 rounded-full flex-shrink-0"
                style={{ backgroundColor: ad.iconBg, color: ad.pointColor }}
              >
                {ad.points}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
