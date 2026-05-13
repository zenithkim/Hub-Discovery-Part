'use client';

export function UserProfileBannerSection() {
  return (
    <div className="px-3 pt-2">
      <img
        src="/figma-sections/banner-utility.png"
        alt="프로필 완성하고 포인트 받기"
        className="w-full rounded-2xl"
        style={{ display: 'block' }}
        draggable={false}
      />
    </div>
  );
}
