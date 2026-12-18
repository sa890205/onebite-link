import { createServerClient } from "@supabase/ssr";
import { type NextRequest, NextResponse } from "next/server";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

// 로그인한 사용자만 접근할 수 있는 페이지: 인덱스, 폴더별, 새 링크
// 여기에 없는 경로(로그인, 회원가입, /privacy 등)는 인증 없이 접근할 수 있다
const isProtectedPath = (pathname: string) =>
  pathname === "/" || pathname === "/new" || pathname.startsWith("/folder/");

export const updateSession = async (request: NextRequest) => {
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(supabaseUrl!, supabaseKey!, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        supabaseResponse = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(name, value, options)
        );
      },
    },
  });

  // 세션 토큰 갱신 (createServerClient와 getClaims 사이에 다른 로직을 넣지 마세요)
  const { data } = await supabase.auth.getClaims();

  const { pathname } = request.nextUrl;
  // 비밀번호 재설정은 리셋 링크로 만들어진 세션이 있어야 하므로, 없으면 링크 발송 페이지로 보낸다
  const redirectPath = isProtectedPath(pathname)
    ? "/login"
    : pathname === "/reset-password"
      ? "/forgot-password"
      : null;

  if (!data?.claims && redirectPath) {
    const redirectResponse = NextResponse.redirect(new URL(redirectPath, request.url));
    // 갱신되거나 삭제된 세션 쿠키가 유실되지 않도록 리다이렉트 응답에도 옮긴다
    supabaseResponse.cookies
      .getAll()
      .forEach((cookie) => redirectResponse.cookies.set(cookie));
    return redirectResponse;
  }

  return supabaseResponse;
};
