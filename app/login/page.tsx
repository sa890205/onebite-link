import { Suspense } from "react";
import Link from "next/link";
import AuthShell from "@/components/auth/AuthShell";
import LoginForm from "@/components/auth/LoginForm";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata("로그인", "한입 링크에 로그인하세요.");

export default function LoginPage() {
  return (
    <AuthShell
      title="로그인"
      footerText="계정이 없으신가요?"
      footerHref="/signup"
      footerLinkLabel="회원가입"
    >
      {/* 폼이 쿼리 문자열을 읽으므로 Suspense가 필요하다 */}
      <Suspense>
        <LoginForm />
      </Suspense>
      <p className="mt-4 text-center text-sm">
        <Link href="/forgot-password" className="link-hover text-[var(--accent-text)]">
          비밀번호를 잊으셨나요?
        </Link>
      </p>
    </AuthShell>
  );
}
