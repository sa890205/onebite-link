import Link from "next/link";
import AuthShell from "@/components/auth/AuthShell";
import LoginForm from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <AuthShell
      title="로그인"
      footerText="계정이 없으신가요?"
      footerHref="/signup"
      footerLinkLabel="회원가입"
    >
      <LoginForm />
      <p className="mt-4 text-center text-sm">
        <Link href="/forgot-password" className="link-hover text-[var(--accent-text)]">
          비밀번호를 잊으셨나요?
        </Link>
      </p>
    </AuthShell>
  );
}
