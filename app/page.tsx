"use client";

import { useState } from "react";

type CopyVariant = {
  emoji: string;
  title: string;
  description: string;
};

const SECTION_TYPES = [
  { value: "리스트 목록",    label: "리스트 목록",    icon: "☰" },
  { value: "썸네일 목록",    label: "썸네일 목록",    icon: "▤" },
  { value: "썸네일 캐러셀",  label: "썸네일 캐러셀",  icon: "◫" },
  { value: "기본카드 캐러셀", label: "기본카드 캐러셀", icon: "▭" },
  { value: "미니카드 그리드", label: "미니카드 그리드", icon: "⊞" },
  { value: "미니카드 캐러셀", label: "미니카드 캐러셀", icon: "▣" },
  { value: "쇼핑 캐러셀",    label: "쇼핑 캐러셀",    icon: "🛍" },
];

const AD_TYPES = [
  { value: "CPC",      label: "CPC",      desc: "Cost Per Click" },
  { value: "CPM",      label: "CPM",      desc: "Cost Per Mille" },
  { value: "CPI",      label: "CPI",      desc: "Cost Per Install" },
  { value: "CPE",      label: "CPE",      desc: "Cost Per Engagement" },
  { value: "CPA",      label: "CPA",      desc: "Cost Per Action" },
  { value: "CPCQuiz",  label: "CPCQuiz",  desc: "Cost Per Click - Quiz" },
  { value: "CPL",      label: "CPL",      desc: "Cost Per Lead" },
  { value: "CPV",      label: "CPV",      desc: "Cost Per View" },
  { value: "CPINSTA",  label: "CPINSTA",  desc: "Cost Per Instagram" },
  { value: "CPQ",      label: "CPQ",      desc: "Cost Per Query" },
  { value: "CPQLite",  label: "CPQLite",  desc: "Cost Per Query Lite" },
  { value: "CPK",      label: "CPK",      desc: "Cost Per Kakao" },
  { value: "CPYoutube",label: "CPYoutube",desc: "Cost Per YouTube" },
  { value: "CPYLike",  label: "CPYLike",  desc: "Cost Per YouTube Like" },
  { value: "CPS",      label: "CPS",      desc: "Cost Per Sale" },
  { value: "CPTicktok",label: "CPTikTok", desc: "Cost Per TikTok" },
  { value: "CPNstore", label: "CPNstore", desc: "Cost Per Naver Store" },
];

const CTR_STRATEGIES = [
  { value: "즉시 보상",   emoji: "🎁", desc: "바로 적립·즉시 지급 강조" },
  { value: "호기심 자극", emoji: "✨", desc: "궁금증으로 클릭 유도" },
  { value: "긴급성",      emoji: "🔥", desc: "지금 바로 행동 유도" },
  { value: "희소성",      emoji: "💎", desc: "한정·선착순 인식" },
  { value: "사회적 증명", emoji: "👥", desc: "다수의 행동 따르기" },
  { value: "FOMO",        emoji: "⏰", desc: "기회 손실 공포" },
  { value: "손실 회피",   emoji: "🛡️", desc: "안 하면 손해라는 심리" },
];

const PH = [
  { title: "게임 미션 참여", description: "매일 새로운 미션 도전" },
  { title: "쇼핑 혜택 받기", description: "첫 구매 포인트 적립" },
  { title: "앱 설치 보상",   description: "설치하고 포인트 받기" },
  { title: "이벤트 참여",    description: "한정 혜택 놓치지 마세요" },
  { title: "카드 발급 완료", description: "발급 즉시 포인트 지급" },
];

// ─── 글자 수 초과 알림 ────────────────────────────────────────
function CharLimitAlert({ message, onClose }: { message: string; onClose: () => void }) {
  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 bg-gray-900 text-white px-4 py-3 rounded-2xl shadow-xl text-sm font-medium">
      <span>⚠️</span>
      <span>{message}</span>
      <button
        onClick={onClose}
        className="ml-1 text-white/50 hover:text-white text-xs transition-colors"
      >
        ✕
      </button>
    </div>
  );
}

// ─── 모듈 레벨 공용 컴포넌트 (SectionPreview 밖에 정의 — 포커스 유지) ────

function UploadSlot({
  slotIndex,
  className,
  slotImages,
  onImageUpload,
}: {
  slotIndex: number;
  className: string;
  slotImages: Record<number, string>;
  onImageUpload: (slotIndex: number, file: File) => void;
}) {
  return (
    <label
      className={`${className} relative cursor-pointer overflow-hidden flex-shrink-0 flex flex-col items-center justify-center gap-0.5 border-[1.5px] border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100 transition-colors group`}
    >
      <input
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onImageUpload(slotIndex, file);
        }}
      />
      {slotImages[slotIndex] ? (
        <>
          <img src={slotImages[slotIndex]} alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-black/25 flex items-center justify-center transition-opacity">
            <span className="text-white text-[9px] font-semibold bg-black/50 px-1.5 py-0.5 rounded-full">변경</span>
          </div>
        </>
      ) : (
        <>
          <span className="text-gray-400 text-sm font-light leading-none">+</span>
          <span className="text-[8px] text-gray-400">이미지</span>
        </>
      )}
    </label>
  );
}

function EditableTitle({
  value,
  onChange,
  onExceed,
  className,
}: {
  value: string;
  onChange: (v: string) => void;
  onExceed: (msg: string) => void;
  className: string;
}) {
  return (
    <input
      type="text"
      value={value}
      placeholder="광고 타이틀 입력"
      className={`${className} bg-transparent outline-none border-b border-transparent hover:border-[#f55b4f]/40 focus:border-[#f55b4f]/70 transition-colors cursor-text min-w-0 w-full placeholder-gray-300`}
      onChange={(e) => {
        onChange(e.target.value.slice(0, 10));
      }}
    />
  );
}

function EditableDesc({
  value,
  onChange,
  onExceed,
  className,
}: {
  value: string;
  onChange: (v: string) => void;
  onExceed: (msg: string) => void;
  className: string;
}) {
  return (
    <input
      type="text"
      value={value}
      placeholder="광고 설명 입력"
      className={`${className} bg-transparent outline-none border-b border-transparent hover:border-[#f55b4f]/40 focus:border-[#f55b4f]/70 transition-colors cursor-text min-w-0 w-full placeholder-gray-300`}
      onChange={(e) => {
        onChange(e.target.value.slice(0, 20));
      }}
    />
  );
}

// ─── SectionPreview 컴포넌트 ─────────────────────────────────
function SectionPreview({
  sectionType,
  slotImages,
  onImageUpload,
  previewTitle,
  previewDesc,
  onTitleChange,
  onDescChange,
  onCharExceeded,
}: {
  sectionType: string;
  slotImages: Record<number, string>;
  onImageUpload: (slotIndex: number, file: File) => void;
  previewTitle: string;
  previewDesc: string;
  onTitleChange: (v: string) => void;
  onDescChange: (v: string) => void;
  onCharExceeded: (msg: string) => void;
}) {
  const RewardBadge = ({ active }: { active?: boolean }) => (
    <span
      className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md flex-shrink-0 whitespace-nowrap ${
        active ? "bg-blue-50 text-blue-600" : "bg-gray-100 text-gray-300"
      }`}
    >
      100P
    </span>
  );

  const SectionHeader = ({ title = "오늘의 추천" }: { title?: string }) => (
    <div className="flex items-center justify-between mb-3 px-0.5">
      <span className="text-[13px] font-bold text-gray-800">{title}</span>
      <span className="text-[10px] text-gray-400">더보기 ›</span>
    </div>
  );

  const wrap = "bg-[#f5f5f5] rounded-2xl p-3";
  const activeCard = "bg-white rounded-2xl shadow-sm ring-1 ring-[#f55b4f]/15";
  const plainCard  = "bg-white rounded-2xl";

  switch (sectionType) {

    // ① 리스트 목록 ─ 세로 3행, 작은 사각 로고
    case "리스트 목록":
      return (
        <div className={wrap}>
          <SectionHeader />
          <div className="space-y-2">
            <div className={`flex items-center gap-3 px-3 py-2.5 ${activeCard}`}>
              <UploadSlot slotIndex={0} className="w-10 h-10 rounded-xl" slotImages={slotImages} onImageUpload={onImageUpload} />
              <div className="flex-1 min-w-0">
                <EditableTitle value={previewTitle} onChange={onTitleChange} onExceed={onCharExceeded} className="text-[12px] font-semibold text-gray-900 truncate" />
                <EditableDesc value={previewDesc} onChange={onDescChange} onExceed={onCharExceeded} className="text-[10px] text-gray-500 mt-0.5 truncate" />
              </div>
              <RewardBadge active />
            </div>
            {[1, 2].map((i) => (
              <div key={i} className={`flex items-center gap-3 px-3 py-2.5 ${plainCard}`}>
                <UploadSlot slotIndex={i} className="w-10 h-10 rounded-xl" slotImages={slotImages} onImageUpload={onImageUpload} />
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-semibold text-gray-400 truncate">{PH[i - 1].title}</p>
                  <p className="text-[10px] text-gray-400 mt-0.5 truncate">{PH[i - 1].description}</p>
                </div>
                <RewardBadge />
              </div>
            ))}
          </div>
        </div>
      );

    // ② 썸네일 목록 ─ 세로 2행, 큰 정사각 썸네일
    case "썸네일 목록":
      return (
        <div className={wrap}>
          <SectionHeader />
          <div className="space-y-2">
            <div className={`flex items-center gap-3 px-3 py-2.5 ${activeCard}`}>
              <UploadSlot slotIndex={0} className="w-[60px] h-[60px] rounded-xl" slotImages={slotImages} onImageUpload={onImageUpload} />
              <div className="flex-1 min-w-0">
                <EditableTitle value={previewTitle} onChange={onTitleChange} onExceed={onCharExceeded} className="text-[12px] font-semibold text-gray-900" />
                <EditableDesc value={previewDesc} onChange={onDescChange} onExceed={onCharExceeded} className="text-[10px] text-gray-500 mt-0.5" />
                <div className="mt-1.5"><RewardBadge active /></div>
              </div>
            </div>
            <div className={`flex items-center gap-3 px-3 py-2.5 ${plainCard}`}>
              <UploadSlot slotIndex={1} className="w-[60px] h-[60px] rounded-xl" slotImages={slotImages} onImageUpload={onImageUpload} />
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-semibold text-gray-400 truncate">{PH[0].title}</p>
                <p className="text-[10px] text-gray-400 mt-0.5 truncate">{PH[0].description}</p>
                <div className="mt-1.5"><RewardBadge /></div>
              </div>
            </div>
          </div>
        </div>
      );

    // ③ 썸네일 캐러셀 ─ 가로 스크롤, 상단 이미지
    case "썸네일 캐러셀":
      return (
        <div className={wrap}>
          <SectionHeader />
          <div className="flex gap-2 overflow-hidden">
            <div className={`w-[108px] flex-shrink-0 overflow-hidden ${activeCard}`}>
              <UploadSlot slotIndex={0} className="w-full h-[68px] rounded-none rounded-t-2xl" slotImages={slotImages} onImageUpload={onImageUpload} />
              <div className="px-2.5 py-2">
                <EditableTitle value={previewTitle} onChange={onTitleChange} onExceed={onCharExceeded} className="text-[11px] font-semibold text-gray-900" />
                <EditableDesc value={previewDesc} onChange={onDescChange} onExceed={onCharExceeded} className="text-[9px] text-gray-500 mt-0.5" />
                <div className="mt-1"><RewardBadge active /></div>
              </div>
            </div>
            {[1, 2].map((i) => (
              <div key={i} className={`w-[108px] flex-shrink-0 overflow-hidden ${plainCard}`}>
                <UploadSlot slotIndex={i} className="w-full h-[68px] rounded-none rounded-t-2xl" slotImages={slotImages} onImageUpload={onImageUpload} />
                <div className="px-2.5 py-2">
                  <p className="text-[11px] font-semibold text-gray-400 truncate">{PH[i - 1].title}</p>
                  <p className="text-[9px] text-gray-400 mt-0.5 truncate">{PH[i - 1].description}</p>
                  <div className="mt-1"><RewardBadge /></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    // ④ 기본카드 캐러셀 ─ 가로 스크롤, 로고+텍스트 카드
    case "기본카드 캐러셀":
      return (
        <div className={wrap}>
          <SectionHeader />
          <div className="flex gap-2.5 overflow-hidden">
            <div className={`w-[148px] flex-shrink-0 p-3 ${activeCard}`}>
              <UploadSlot slotIndex={0} className="w-12 h-12 rounded-xl mb-2" slotImages={slotImages} onImageUpload={onImageUpload} />
              <EditableTitle value={previewTitle} onChange={onTitleChange} onExceed={onCharExceeded} className="text-[12px] font-bold text-gray-900 leading-tight" />
              <EditableDesc value={previewDesc} onChange={onDescChange} onExceed={onCharExceeded} className="text-[10px] text-gray-500 mt-0.5 leading-relaxed" />
              <div className="mt-2"><RewardBadge active /></div>
            </div>
            <div className={`w-[148px] flex-shrink-0 p-3 ${plainCard}`}>
              <UploadSlot slotIndex={1} className="w-12 h-12 rounded-xl mb-2" slotImages={slotImages} onImageUpload={onImageUpload} />
              <p className="text-[12px] font-bold text-gray-400 truncate">{PH[0].title}</p>
              <p className="text-[10px] text-gray-400 mt-0.5 leading-relaxed truncate">{PH[0].description}</p>
              <div className="mt-2"><RewardBadge /></div>
            </div>
          </div>
        </div>
      );

    // ⑤ 미니카드 그리드 ─ 3×2 격자
    case "미니카드 그리드":
      return (
        <div className={wrap}>
          <SectionHeader />
          <div className="grid grid-cols-3 gap-2">
            <div className={`p-2 flex flex-col items-center gap-1 text-center ${activeCard}`}>
              <UploadSlot slotIndex={0} className="w-9 h-9 rounded-xl" slotImages={slotImages} onImageUpload={onImageUpload} />
              <EditableTitle value={previewTitle} onChange={onTitleChange} onExceed={onCharExceeded} className="text-[9px] font-semibold text-gray-900 text-center" />
              <RewardBadge active />
            </div>
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className={`p-2 flex flex-col items-center gap-1 text-center ${plainCard}`}>
                <UploadSlot slotIndex={i} className="w-9 h-9 rounded-xl" slotImages={slotImages} onImageUpload={onImageUpload} />
                <p className="text-[9px] font-semibold text-gray-400 line-clamp-2 w-full">
                  {PH[i - 1]?.title ?? PH[0].title}
                </p>
                <RewardBadge />
              </div>
            ))}
          </div>
        </div>
      );

    // ⑥ 미니카드 캐러셀 ─ 가로 스크롤 미니 카드
    case "미니카드 캐러셀":
      return (
        <div className={wrap}>
          <SectionHeader />
          <div className="flex gap-2 overflow-hidden">
            <div className={`w-[72px] flex-shrink-0 p-2 flex flex-col items-center gap-1 text-center ${activeCard}`}>
              <UploadSlot slotIndex={0} className="w-9 h-9 rounded-xl" slotImages={slotImages} onImageUpload={onImageUpload} />
              <EditableTitle value={previewTitle} onChange={onTitleChange} onExceed={onCharExceeded} className="text-[9px] font-semibold text-gray-900 text-center" />
              <RewardBadge active />
            </div>
            {[1, 2, 3].map((i) => (
              <div key={i} className={`w-[72px] flex-shrink-0 p-2 flex flex-col items-center gap-1 text-center ${plainCard}`}>
                <UploadSlot slotIndex={i} className="w-9 h-9 rounded-xl" slotImages={slotImages} onImageUpload={onImageUpload} />
                <p className="text-[9px] font-semibold text-gray-400 line-clamp-2 w-full">
                  {PH[i - 1].title}
                </p>
                <RewardBadge />
              </div>
            ))}
          </div>
        </div>
      );

    // ⑦ 쇼핑 캐러셀 ─ 상품 이미지 + 적립 표시
    case "쇼핑 캐러셀":
      return (
        <div className={wrap}>
          <SectionHeader title="쇼핑 혜택" />
          <div className="flex gap-2.5 overflow-hidden">
            <div className={`w-[108px] flex-shrink-0 overflow-hidden ${activeCard}`}>
              <UploadSlot slotIndex={0} className="w-full h-[80px] rounded-none rounded-t-2xl" slotImages={slotImages} onImageUpload={onImageUpload} />
              <div className="px-2.5 py-2">
                <EditableTitle value={previewTitle} onChange={onTitleChange} onExceed={onCharExceeded} className="text-[11px] font-semibold text-gray-900" />
                <EditableDesc value={previewDesc} onChange={onDescChange} onExceed={onCharExceeded} className="text-[9px] text-gray-500 mt-0.5" />
                <p className="text-[10px] font-bold text-[#f55b4f] mt-1">포인트 적립</p>
              </div>
            </div>
            {[1, 2].map((i) => (
              <div key={i} className={`w-[108px] flex-shrink-0 overflow-hidden ${plainCard}`}>
                <UploadSlot slotIndex={i} className="w-full h-[80px] rounded-none rounded-t-2xl" slotImages={slotImages} onImageUpload={onImageUpload} />
                <div className="px-2.5 py-2">
                  <p className="text-[11px] font-semibold text-gray-400 truncate">{PH[i - 1].title}</p>
                  <p className="text-[9px] text-gray-400 mt-0.5 truncate">{PH[i - 1].description}</p>
                  <p className="text-[10px] font-bold text-gray-300 mt-1">포인트 적립</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    default:
      return null;
  }
}

// ─── 메인 페이지 ─────────────────────────────────────────────
export default function Home() {
  const [sectionType, setSectionType] = useState("리스트 목록");
  const [adType, setAdType] = useState("CPA");
  const [userAction, setUserAction] = useState("");
  const [brandName, setBrandName] = useState("");
  const [rewardMin, setRewardMin] = useState("");
  const [rewardMax, setRewardMax] = useState("");
  const [rewardUnit, setRewardUnit] = useState("P");
  const [urlInput, setUrlInput] = useState("");
  const [selectedStrategies, setSelectedStrategies] = useState<string[]>([]);

  const toggleStrategy = (value: string) => {
    setSelectedStrategies((prev) =>
      prev.includes(value) ? prev.filter((s) => s !== value) : [...prev, value]
    );
  };
  const [copies, setCopies] = useState<CopyVariant[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  // 테스트 화면 편집 상태
  const [previewTitle, setPreviewTitle] = useState("");
  const [previewDesc,  setPreviewDesc]  = useState("");
  const [slotImages,   setSlotImages]   = useState<Record<number, string>>({});
  const [alertMsg,     setAlertMsg]     = useState<string | null>(null);

  const showAlert = (msg: string) => {
    setAlertMsg(msg);
    setTimeout(() => setAlertMsg(null), 3000);
  };

  const handleImageUpload = (slotIndex: number, file: File) => {
    const url = URL.createObjectURL(file);
    setSlotImages((prev) => ({ ...prev, [slotIndex]: url }));
  };

  const handleGenerate = async () => {
    if (!userAction.trim()) {
      setError("유저 목표/행동을 입력해주세요.");
      return;
    }

    setLoading(true);
    setError("");
    setCopies([]);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sectionType, adType, brandName, userAction, rewardMin, rewardMax, rewardUnit, url: urlInput, selectedStrategies }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "생성에 실패했습니다.");
        return;
      }

      const generated: CopyVariant[] = data.copies || [];
      setCopies(generated);

      // 첫 번째 카피를 테스트 화면에 자동 반영
      if (generated[0]) {
        setPreviewTitle(generated[0].title);
        setPreviewDesc(generated[0].description);
      }
    } catch {
      setError("카피 생성 중 오류가 발생했어요. 다시 시도해주세요.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (index: number, copy: CopyVariant) => {
    const text = `${copy.emoji} ${copy.title}\n${copy.description}`;
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  // 추천 카피 항목 클릭 → 테스트 화면에 적용
  const applyToPreview = (copy: CopyVariant) => {
    setPreviewTitle(copy.title);
    setPreviewDesc(copy.description);
  };

  return (
    <div className="min-h-screen bg-[#f9fafb]">
      {/* 글자 수 초과 알림 */}
      {alertMsg && <CharLimitAlert message={alertMsg} onClose={() => setAlertMsg(null)} />}

      {/* 헤더 */}
      <header className="bg-white border-b border-gray-100 px-6 py-3 sticky top-0 z-10">
        <div className="max-w-[935px] mx-auto flex items-center justify-between">
          <span className="text-base font-semibold text-gray-900">광고 카피 라이팅 머신</span>
          <a
            href="/prototype"
            className="flex items-center gap-2 px-3.5 py-1.5 bg-violet-50 text-violet-700 rounded-full text-xs font-medium hover:bg-violet-100 transition-colors"
          >
            <span className="w-4 h-4 bg-violet-200 rounded flex items-center justify-center text-[9px] font-bold text-violet-700">B</span>
            개인화 테스트
            <span className="text-violet-400">&rarr;</span>
          </a>
        </div>
      </header>

      <main className="max-w-[935px] mx-auto px-6 py-6">
        {/* 상단: 선택 정보(좌) + 테스트 화면 / UI 타입(우) */}
        <div className="flex gap-[50px] mb-6 items-start">

          {/* ─── 왼쪽: 선택 정보 ─── */}
          <div className="flex-1">
            <p className="text-[#999] text-sm mb-3">선택 정보</p>
            <div className="bg-white rounded-2xl p-6 flex flex-col gap-5">

              {/* 0. 브랜드명 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">브랜드명</label>
                <input
                  type="text"
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  placeholder="예: 배달의민족, 토스, 올리브영"
                  className="w-full px-3 py-2.5 bg-[#f9fafb] border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f55b4f] focus:border-transparent"
                />
              </div>

              {/* 1. 광고주 URL (선택) */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  광고주 URL
                  <span className="ml-1.5 text-xs font-normal text-gray-400">선택 — 입력 시 페이지 맥락을 카피에 반영해요</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm select-none">🔗</span>
                  <input
                    type="url"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    placeholder="https://example.com"
                    className="w-full pl-8 pr-3 py-2.5 bg-[#f9fafb] border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f55b4f] focus:border-transparent"
                  />
                  {urlInput && (
                    <button
                      type="button"
                      onClick={() => setUrlInput("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-500 text-xs transition-colors"
                    >
                      ✕
                    </button>
                  )}
                </div>
                {urlInput && (
                  <p className="mt-1.5 text-[11px] text-[#f55b4f] flex items-center gap-1">
                    <span>✓</span> 카피 생성 시 URL 맥락이 자동 반영돼요
                  </p>
                )}
              </div>

              {/* 2. 광고 과금 타입 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">광고 과금 타입</label>
                <select
                  value={adType}
                  onChange={(e) => setAdType(e.target.value)}
                  className="w-full px-3 py-2.5 bg-[#f9fafb] border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#f55b4f] focus:border-transparent appearance-none cursor-pointer"
                >
                  {AD_TYPES.map((t) => (
                    <option key={t.value} value={t.value}>{t.label} — {t.desc}</option>
                  ))}
                </select>
              </div>

              {/* 2. 유저 목표/행동 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  유저 목표/행동 <span className="text-[#f55b4f]">*</span>
                </label>
                <textarea
                  value={userAction}
                  onChange={(e) => { setUserAction(e.target.value); if (error) setError(""); }}
                  placeholder="예: 앱 설치 후 회원가입, 쇼핑몰 첫 구매, 뉴스 기사 읽기 등"
                  rows={4}
                  className="w-full px-3 py-2.5 bg-[#f9fafb] border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f55b4f] focus:border-transparent resize-none"
                />
              </div>

              {/* 3. 카피 전략 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  카피 전략
                  <span className="ml-1.5 text-xs font-normal text-gray-400">복수 선택 가능 — 선택 시 CTR 트리거 자동 적용</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {CTR_STRATEGIES.map((s) => {
                    const active = selectedStrategies.includes(s.value);
                    return (
                      <button
                        key={s.value}
                        type="button"
                        onClick={() => toggleStrategy(s.value)}
                        title={s.desc}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                          active
                            ? "bg-[#f55b4f] text-white border-[#f55b4f] shadow-sm"
                            : "bg-white text-gray-600 border-gray-200 hover:border-[#f55b4f]/50 hover:text-[#f55b4f]"
                        }`}
                      >
                        <span>{s.emoji}</span>
                        <span>{s.value}</span>
                      </button>
                    );
                  })}
                </div>
                {selectedStrategies.length > 0 && (
                  <p className="mt-2 text-[11px] text-[#f55b4f] flex items-center gap-1">
                    <span>✓</span> {selectedStrategies.join(", ")} 전략이 카피에 반영돼요
                  </p>
                )}
              </div>

              {/* 4. 보상 규모 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">보상 규모</label>
                <div className="flex items-center gap-3">
                  <div className="flex-1">
                    <p className="text-xs text-gray-400 mb-1">최솟값</p>
                    <div className="relative">
                      <input
                        type="number" value={rewardMin} onChange={(e) => setRewardMin(e.target.value)}
                        placeholder="0" min={0}
                        className="w-full px-3 py-2.5 bg-[#f9fafb] border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f55b4f] focus:border-transparent"
                      />
                    </div>
                  </div>
                  <span className="text-gray-300 mt-5">—</span>
                  <div className="flex-1">
                    <p className="text-xs text-gray-400 mb-1">최댓값</p>
                    <div className="relative">
                      <input
                        type="number" value={rewardMax} onChange={(e) => setRewardMax(e.target.value)}
                        placeholder="0" min={0}
                        className="w-full px-3 py-2.5 bg-[#f9fafb] border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f55b4f] focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>
                <div className="mt-2">
                  <p className="text-xs text-gray-400 mb-1">단위</p>
                  <input
                    type="text"
                    value={rewardUnit}
                    onChange={(e) => setRewardUnit(e.target.value)}
                    placeholder="예: P, 포인트, 원, 캐시"
                    className="w-full px-3 py-2.5 bg-[#f9fafb] border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#f55b4f] focus:border-transparent"
                  />
                </div>
              </div>

              {error && (
                <p className="text-sm text-red-500 flex items-center gap-1.5">
                  <span>⚠️</span> {error}
                </p>
              )}

              <button
                onClick={handleGenerate}
                disabled={loading}
                className="w-full py-5 bg-[#f55b4f] text-white font-semibold rounded-[19px] hover:bg-[#e04a3f] active:bg-[#cc4238] disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-xl mt-2"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    카피 생성 중...
                  </span>
                ) : "카피 생성하기"}
              </button>
            </div>
          </div>

          {/* ─── 오른쪽: 테스트 화면 + UI 타입 선택 ─── */}
          <div className="w-[336px] flex-shrink-0">

            {/* 테스트 화면 */}
            <div className="flex items-center gap-2 mb-3">
              <p className="text-[#999] text-sm">테스트 화면</p>
              <span className="text-[10px] text-[#f55b4f]/70 bg-[#f55b4f]/8 px-2 py-0.5 rounded-full">
                첫 번째 항목 직접 편집 가능
              </span>
            </div>
            <div className="mb-6">
              <SectionPreview
                sectionType={sectionType}
                slotImages={slotImages}
                onImageUpload={handleImageUpload}
                previewTitle={previewTitle}
                previewDesc={previewDesc}
                onTitleChange={setPreviewTitle}
                onDescChange={setPreviewDesc}
                onCharExceeded={showAlert}
              />
            </div>

            {/* UI 타입 선택 */}
            <p className="text-[#999] text-sm mb-3">UI 타입 선택</p>
            <div className="bg-[#e6e6e6] rounded-[11px] p-3 flex flex-col gap-1.5">
              {SECTION_TYPES.map((t) => (
                <button
                  key={t.value}
                  onClick={() => { setSectionType(t.value); setSlotImages({}); }}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left transition-all ${
                    sectionType === t.value ? "bg-white shadow-sm" : "bg-white/40 hover:bg-white/70"
                  }`}
                >
                  <span className="text-base w-5 text-center flex-shrink-0">{t.icon}</span>
                  <span className={`text-xs font-medium ${sectionType === t.value ? "text-[#f55b4f]" : "text-gray-600"}`}>
                    {t.label}
                  </span>
                  {sectionType === t.value && (
                    <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#f55b4f] flex-shrink-0" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 하단: 추천 카피 */}
        <div>
          <p className="text-[#999] text-sm mb-3">추천 카피</p>
          <div className="bg-white rounded-2xl p-6 min-h-[188px]">
            {loading && (
              <div className="flex flex-col items-center justify-center py-10 gap-3">
                <span className="inline-block w-6 h-6 border-2 border-[#f55b4f] border-t-transparent rounded-full animate-spin" />
                <p className="text-sm text-[#999]">생성중</p>
              </div>
            )}

            {!loading && copies.length === 0 && (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center mb-3">
                  <span className="text-2xl">✍️</span>
                </div>
                <p className="text-sm text-[#999]">왼쪽에서 정보를 입력하고 카피 생성하기를 눌러보세요</p>
              </div>
            )}

            {!loading && copies.length > 0 && (
              <div className="grid grid-cols-3 gap-4">
                {copies.map((copy, index) => (
                  <div key={index} className="bg-[#f9fafb] rounded-2xl p-4 flex flex-col gap-3">
                    <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center">
                      <span className="text-2xl">{copy.emoji}</span>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-400 mb-0.5 font-medium">TITLE</p>
                      <p className="font-semibold text-gray-900 text-sm">{copy.title}</p>
                      <p className={`text-[11px] mt-0.5 ${copy.title.length > 10 ? "text-red-400" : "text-gray-400"}`}>
                        {copy.title.length}자{copy.title.length > 10 && " (초과)"}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-400 mb-0.5 font-medium">DESCRIPTION</p>
                      <p className="text-sm text-gray-600 leading-relaxed">{copy.description}</p>
                      <p className={`text-[11px] mt-0.5 ${copy.description.length > 20 ? "text-red-400" : "text-gray-400"}`}>
                        {copy.description.length}자{copy.description.length > 20 && " (초과)"}
                      </p>
                    </div>
                    <div className="mt-auto pt-3 border-t border-gray-200 flex gap-2">
                      <button
                        onClick={() => applyToPreview(copy)}
                        className="flex-1 text-xs font-medium text-gray-500 hover:text-gray-700 transition-colors"
                      >
                        테스트 적용
                      </button>
                      <div className="w-px bg-gray-200" />
                      <button
                        onClick={() => handleCopy(index, copy)}
                        className="flex-1 text-xs font-medium text-[#f55b4f] hover:text-[#e04a3f] transition-colors"
                      >
                        {copiedIndex === index ? "✅ 복사됨!" : "복사"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {!loading && copies.length > 0 && (
            <button
              onClick={handleGenerate}
              className="w-full mt-3 py-2.5 border border-gray-300 text-sm text-gray-600 font-medium rounded-xl hover:bg-gray-50 transition-colors"
            >
              🔄  다시 생성하기
            </button>
          )}
        </div>
      </main>
    </div>
  );
}
