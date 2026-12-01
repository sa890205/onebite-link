"use client";

import { useCallback, useLayoutEffect, useState } from "react";
import Toast from "@/components/ui/Toast";
import { createClient } from "@/utils/supabase/client";

export default function LogoutButton() {
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  const closeToast = useCallback(() => setFailed(false), []);

  // Cache Components는 페이지를 이동해도 상태를 보존하므로, 벗어날 때 토스트를 지운다
  useLayoutEffect(() => {
    return () => setFailed(false);
  }, []);

  async function handleClick() {
    setLoading(true);
    setFailed(false);
    try {
      // local: 이 브라우저의 세션만 종료한다. 서버 요청이 실패해도 저장된 세션은 삭제된다
      await createClient().auth.signOut({ scope: "local" });
      // 메모리에 남은 폴더·링크와 라우터 캐시를 버리도록 전체 페이지를 새로 불러온다
      // 이동이 끝날 때까지 버튼은 비활성 상태로 둔다
      window.location.replace("/login");
    } catch {
      setFailed(true);
      setLoading(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        disabled={loading}
        className="item-hover mt-auto rounded-md px-3 py-2 text-left text-sm text-[var(--text-sub)] disabled:cursor-not-allowed disabled:opacity-40"
      >
        {loading ? "로그아웃 중..." : "로그아웃"}
      </button>
      {failed && (
        <Toast message="로그아웃에 실패했습니다. 잠시 후 다시 시도해주세요." onClose={closeToast} />
      )}
    </>
  );
}
