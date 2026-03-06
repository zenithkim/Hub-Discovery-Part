import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BenefitHub 라이팅 머신",
  description: "BenefitHub UX 카피 자동 생성 도구",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
