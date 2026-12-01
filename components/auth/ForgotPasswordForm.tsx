"use client";

import { useCallback, useLayoutEffect, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import Toast from "@/components/ui/Toast";
import { DEFAULT_RESET_REQUEST_ERROR, toResetRequestErrorMessage } from "@/lib/auth-errors";
import { createClient } from "@/utils/supabase/client";
import AuthInput from "./AuthInput";

export default function ForgotPasswordForm() {
  const invalidLink = useSearchParams().get("error") === "invalid_link";
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);
  // 같은 오류가 다시 나도 토스트가 새로 뜨도록 id를 함께 둔다
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null);
  // state가 화면에 반영되기 전의 연속 제출까지 막기 위한 플래그
  const submittingRef = useRef(false);

  const filled = email.trim() !== "";

  const closeToast = useCallback(() => setToast(null), []);

  function showError(message: string) {
    setToast((prev) => ({ id: (prev?.id ?? 0) + 1, message }));
  }

  // Cache Components는 페이지를 이동해도 상태를 보존하므로, 벗어날 때 토스트와 발송 안내를 지운다
  useLayoutEffect(() => {
    return () => {
      setToast(null);
      setSentTo(null);
    };
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!filled || submittingRef.current) return;

    submittingRef.current = true;
    setLoading(true);
    setSentTo(null);
    setToast(null);
    try {
      const address = email.trim();
      const { error } = await createClient().auth.resetPasswordForEmail(address, {
        redirectTo: `${window.location.origin}/auth/callback`,
      });
      if (error) {
        showError(toResetRequestErrorMessage(error));
      } else {
        setSentTo(address);
      }
    } catch {
      showError(DEFAULT_RESET_REQUEST_ERROR);
    }
    submittingRef.current = false;
    setLoading(false);
  }

  return (
    // 브라우저 기본 검사 말풍선 대신 한국어 토스트로 안내하기 위해 noValidate를 사용한다
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      {invalidLink && !sentTo && (
        <p role="alert" className="text-sm text-[var(--error)]">
          리셋 링크가 만료되었거나 올바르지 않습니다. 링크를 다시 발송한 뒤, 같은 브라우저에서
          열어주세요.
        </p>
      )}
      <AuthInput
        id="email"
        label="이메일"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        readOnly={loading}
      />
      <button
        type="submit"
        disabled={!filled || loading}
        className="btn-primary mt-2 rounded-md bg-[var(--accent)] px-4 py-2 text-sm text-white disabled:cursor-not-allowed disabled:opacity-40"
      >
        {loading ? "발송 중..." : "비밀번호 리셋 링크 발송"}
      </button>
      {sentTo && (
        // 가입 여부가 드러나지 않도록 조건부 문구로 안내한다
        <p role="status" className="text-sm text-[var(--text-sub)]">
          {sentTo}(으)로 가입된 계정이 있다면 리셋 링크를 발송했습니다. 이 브라우저에서 메일의
          링크를 열어주세요.
        </p>
      )}
      {toast && <Toast key={toast.id} message={toast.message} onClose={closeToast} />}
    </form>
  );
}
