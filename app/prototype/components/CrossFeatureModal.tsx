import { CrossFeatureModalData } from '../types';

const FEATURE_EMOJI: Record<string, string> = {
  '럭키박스': '🎁',
  '행운뽑기': '🎰',
  '미션팩':   '🎮',
};

const DIFFICULTY_LABEL: Record<string, string> = {
  Low: '쉬움',
  Medium: '보통',
  High: '어려움',
};

const DIFFICULTY_COLOR: Record<string, string> = {
  Low: 'text-green-600 bg-green-50',
  Medium: 'text-amber-600 bg-amber-50',
  High: 'text-red-600 bg-red-50',
};

export function CrossFeatureModal({
  data,
  onClose,
}: {
  data: CrossFeatureModalData;
  onClose: () => void;
}) {
  return (
    <div className="absolute inset-0 z-30 flex items-end" onClick={onClose}>
      {/* 딤 배경 */}
      <div className="absolute inset-0 bg-black/50" />

      {/* 바텀시트 */}
      <div
        className="relative w-full rounded-t-3xl px-5 pt-6 pb-5 animate-slide-up"
        style={{ backgroundColor: 'var(--hub-card-bg)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* 핸들바 */}
        <div
          className="absolute top-2.5 left-1/2 -translate-x-1/2 w-10 h-1 rounded-full"
          style={{ backgroundColor: 'var(--hub-border)' }}
        />

        {/* 완료 → 추천 피처 */}
        <div className="flex items-center justify-center gap-4 mb-5">
          <div className="text-center">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mb-1.5"
              style={{ backgroundColor: 'var(--hub-card-bg-secondary)' }}
            >
              <span className="text-3xl">{FEATURE_EMOJI[data.completedFeature] || '✅'}</span>
            </div>
            <p className="text-[10px]" style={{ color: 'var(--hub-text-secondary)' }}>{data.completedFeature}</p>
            <p className="text-[9px] text-green-600 font-medium">완료!</p>
          </div>

          <div className="flex flex-col items-center gap-0.5">
            <span className="text-2xl" style={{ color: 'var(--hub-primary)' }}>→</span>
            <span className="text-[8px]" style={{ color: 'var(--hub-text-tertiary)' }}>다음 추천</span>
          </div>

          <div className="text-center">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mb-1.5 ring-2"
              style={{
                backgroundColor: 'var(--hub-badge-bg)',
                ['--tw-ring-color' as string]: 'var(--hub-primary)',
                ['--tw-ring-opacity' as string]: '0.2',
              }}
            >
              <span className="text-3xl">{FEATURE_EMOJI[data.nextFeature] || '🎯'}</span>
            </div>
            <p className="text-[10px] font-bold" style={{ color: 'var(--hub-primary)' }}>{data.nextFeature}</p>
          </div>
        </div>

        {/* 보상 미리보기 */}
        <div
          className="rounded-2xl p-3.5 text-center mb-4"
          style={{ backgroundColor: 'var(--hub-badge-bg)' }}
        >
          <p className="text-[14px] font-bold" style={{ color: 'var(--hub-primary)' }}>
            {data.rewardPreview} 적립 가능
          </p>
          <div className="flex items-center justify-center gap-2 mt-1.5">
            <span className={`text-[9px] font-medium px-2 py-0.5 rounded-full ${DIFFICULTY_COLOR[data.difficulty]}`}>
              난이도: {DIFFICULTY_LABEL[data.difficulty]}
            </span>
          </div>
        </div>

        {/* CTA */}
        <button
          className="w-full rounded-2xl py-3.5 font-bold text-[14px] active:scale-[0.98] transition-all"
          style={{
            backgroundColor: 'var(--hub-primary)',
            color: 'var(--hub-primary-content)',
          }}
        >
          {data.nextFeature} 참여하기
        </button>
        <button
          onClick={onClose}
          className="w-full mt-2 py-2.5 text-[13px] transition-colors"
          style={{ color: 'var(--hub-text-tertiary)' }}
        >
          다음에 할게요
        </button>
      </div>
    </div>
  );
}
