import type { Metadata } from "next";
import "./globals.css";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/metadata";
import { Suspense } from "react";
import FolderLoader from "@/components/folders/FolderLoader";

// OG 이미지 등 상대 경로가 절대 URL로 바뀌는 기준. 배포 환경에서는 실제 도메인이어야 한다.
function getSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  // app/favicon.ico는 파일 규칙으로 자동 적용된다.
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "ko_KR",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: [{ url: "/thumbnail.png", width: 2400, height: 1260, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: ["/thumbnail.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <Suspense fallback={<p className="p-4 text-sm text-[var(--text-sub)]">불러오는 중...</p>}>
          <FolderLoader>{children}</FolderLoader>
        </Suspense>
      </body>
    </html>
  );
}
