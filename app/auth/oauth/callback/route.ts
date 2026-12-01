import { cookies } from "next/headers";
import { type NextRequest, NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

// 소셜 로그인(카카오) 인증이 끝난 뒤 돌아오는 곳: 일회용 코드를 세션으로 교환한다
export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");

  if (code) {
    const supabase = createClient(await cookies());
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(new URL("/", request.url));
    }
  }

  // 사용자가 동의 화면에서 취소했거나, 인증에 실패한 경우
  return NextResponse.redirect(new URL("/login?error=oauth_failed", request.url));
}
