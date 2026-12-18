import type { Metadata } from "next";

export const SITE_NAME = "한입 링크";
export const SITE_DESCRIPTION = "북마크 서비스";

// 페이지 metadata의 openGraph는 부모 값을 통째로 덮어쓰므로(얕은 병합),
// 썸네일 이미지를 포함한 OG 정보를 이 헬퍼로 한 번에 만든다.
export function createMetadata(title: string, description = SITE_DESCRIPTION): Metadata {
  return {
    title,
    description,
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "ko_KR",
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [{ url: "/thumbnail.png", width: 2400, height: 1260, alt: SITE_NAME }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      images: ["/thumbnail.png"],
    },
  };
}
