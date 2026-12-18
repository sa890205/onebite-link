import Link from "next/link";
import AuthShell from "@/components/auth/AuthShell";
import SignupForm from "@/components/auth/SignupForm";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata("회원가입", "한입 링크에 가입하고 링크를 모아보세요.");

export default function SignupPage() {
  return (
    <AuthShell
      title="회원가입"
      footerText="이미 계정이 있으신가요?"
      footerHref="/login"
      footerLinkLabel="로그인"
    >
      <SignupForm />
      <p className="mt-4 text-center text-xs text-[var(--text-sub)]">
        가입하면{" "}
        <Link href="/privacy" className="link-hover underline">
          개인정보 처리방침
        </Link>
        에 따라 개인정보가 처리됩니다.
      </p>
    </AuthShell>
  );
}
