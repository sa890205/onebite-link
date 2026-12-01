import AuthShell from "@/components/auth/AuthShell";
import ResetPasswordForm from "@/components/auth/ResetPasswordForm";

export default function ResetPasswordPage() {
  return (
    <AuthShell
      title="비밀번호 재설정"
      footerText="변경하지 않으시겠어요?"
      footerHref="/"
      footerLinkLabel="홈으로"
    >
      <ResetPasswordForm />
    </AuthShell>
  );
}
