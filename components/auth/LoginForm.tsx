"use client";

import { useCallback, useLayoutEffect, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import Toast from "@/components/ui/Toast";
import { DEFAULT_LOGIN_ERROR, toLoginErrorMessage } from "@/lib/auth-errors";
import { createClient } from "@/utils/supabase/client";
import AuthInput from "./AuthInput";
import KakaoLoginButton from "./KakaoLoginButton";

export default function LoginForm() {
  const oauthFailed = useSearchParams().get("error") === "oauth_failed";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  // 같은 오류가 다시 나도 토스트가 새로 뜨도록 id를 함께 둔다
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null);
  // state가 화면에 반영되기 전의 연속 제출까지 막기 위한 플래그
  const submittingRef = useRef(false);

  const filled = email.trim() !== "" && password !== "";

  const closeToast = useCallback(() => setToast(null), []);

  function showError(message: string) {
    setToast((prev) => ({ id: (prev?.id ?? 0) + 1, message }));
  }

  // Cache Components는 페이지를 이동해도 상태를 보존하므로, 벗어날 때 토스트를 지운다
  useLayoutEffect(() => {
    return () => setToast(null);
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!filled || submittingRef.current) return;

    submittingRef.current = true;
    setLoading(true);
    setToast(null);
    try {
      const { error } = await createClient().auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) {
        showError(toLoginErrorMessage(error));
      } else {
        // 로그인 전에 불러온 폴더·링크와 라우터 캐시를 버리도록 전체 페이지를 새로 불러온다
        // 이동이 끝날 때까지 버튼은 비활성 상태로 둔다
        window.location.replace("/");
        return;
      }
    } catch {
      showError(DEFAULT_LOGIN_ERROR);
    }
    submittingRef.current = false;
    setLoading(false);
  }

  return (
    // 브라우저 기본 검사 말풍선 대신 한국어 토스트로 안내하기 위해 noValidate를 사용한다
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      {oauthFailed && (
        <p role="alert" className="text-sm text-[var(--error)]">
          카카오 로그인이 취소되었거나 실패했습니다. 다시 시도해주세요.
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
      <AuthInput
        id="password"
        label="비밀번호"
        type="password"
        autoComplete="current-password"
        placeholder="비밀번호를 입력하세요"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        readOnly={loading}
      />
      <button
        type="submit"
        disabled={!filled || loading}
        className="btn-primary mt-2 rounded-md bg-[var(--accent)] px-4 py-2 text-sm text-white disabled:cursor-not-allowed disabled:opacity-40"
      >
        {loading ? "로그인 중..." : "로그인"}
      </button>
      <KakaoLoginButton disabled={loading} onError={showError} />
      {toast && <Toast key={toast.id} message={toast.message} onClose={closeToast} />}
    </form>
  );
}
