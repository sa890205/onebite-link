import { Suspense } from "react";
import AuthShell from "@/components/auth/AuthShell";
import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      title="비밀번호 찾기"
      footerText="비밀번호가 기억나셨나요?"
      footerHref="/login"
      footerLinkLabel="로그인"
    >
      {/* 폼이 쿼리 문자열을 읽으므로 Suspense가 필요하다 */}
      <Suspense>
        <ForgotPasswordForm />
      </Suspense>
    </AuthShell>
  );
}
