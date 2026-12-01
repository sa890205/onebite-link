import { cookies } from "next/headers";
import { type NextRequest, NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

// 비밀번호 리셋 메일의 링크가 도착하는 곳: 일회용 코드를 세션으로 교환한다
export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");

  if (code) {
    const supabase = createClient(await cookies());
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(new URL("/reset-password", request.url));
    }
  }

  // 링크가 만료·재사용됐거나, 메일을 요청한 브라우저가 아닌 곳에서 연 경우
  return NextResponse.redirect(new URL("/forgot-password?error=invalid_link", request.url));
}
