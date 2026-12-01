"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { DEFAULT_KAKAO_LOGIN_ERROR } from "@/lib/auth-errors";
import { createClient } from "@/utils/supabase/client";

type Props = {
  disabled?: boolean;
  onError: (message: string) => void;
};

export default function KakaoLoginButton({ disabled = false, onError }: Props) {
  const [loading, setLoading] = useState(false);

  // 카카오 화면에서 뒤로 가기로 돌아오면 브라우저가 이전 상태를 복원하므로 버튼을 되살린다
  useEffect(() => {
    const restore = (e: PageTransitionEvent) => {
      if (e.persisted) setLoading(false);
    };
    window.addEventListener("pageshow", restore);
    return () => window.removeEventListener("pageshow", restore);
  }, []);

  async function handleClick() {
    if (loading) return;
    setLoading(true);
    try {
      const { error } = await createClient().auth.signInWithOAuth({
        provider: "kakao",
        options: { redirectTo: `${window.location.origin}/auth/oauth/callback` },
      });
      if (error) {
        onError(DEFAULT_KAKAO_LOGIN_ERROR);
        setLoading(false);
      }
      // 성공하면 카카오 로그인 화면으로 이동하므로, 이동이 끝날 때까지 버튼은 비활성 상태로 둔다
    } catch {
      onError(DEFAULT_KAKAO_LOGIN_ERROR);
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={disabled || loading}
      aria-label="카카오 로그인"
      className="block w-full rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-40"
    >
      <Image
        src="/kakao_login_medium_wide.png"
        alt=""
        width={300}
        height={45}
        className="h-auto w-full"
        priority
      />
    </button>
  );
}
