import type { ReactNode } from "react";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { LINK_COLUMNS, toLinkItem } from "@/lib/links";
import { createClient } from "@/utils/supabase/server";
import FolderProvider from "./FolderProvider";

export default async function FolderLoader({ children }: { children: ReactNode }) {
  // Supabase 클라이언트는 세션 만료를 확인하려고 Date.now()를 호출한다.
  // Cache Components는 이런 값을 프리렌더 중에 쓰지 못하게 하므로, 요청 시점으로 미룬다
  await connection();
  const supabase = createClient(await cookies());
  const { data: auth } = await supabase.auth.getClaims();
  const userId = auth?.claims.sub ?? null;

  // 로그인하지 않았다면(로그인·회원가입 페이지 등) 불러올 데이터가 없다
  if (!userId) {
    return (
      <FolderProvider key="anonymous" userId={null} initialFolders={[]} initialLinks={[]}>
        {children}
      </FolderProvider>
    );
  }

  // 현재 로그인한 사용자의 데이터만 불러온다
  const [folderResult, linkResult] = await Promise.all([
    supabase
      .from("folders")
      .select("id, name")
      .eq("user_id", userId)
      .order("created_at")
      .order("id"),
    supabase
      .from("links")
      .select(LINK_COLUMNS)
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .order("id", { ascending: false }),
  ]);
  if (folderResult.error) {
    throw new Error(`폴더 목록을 불러오지 못했습니다: ${folderResult.error.message}`);
  }
  if (linkResult.error) {
    throw new Error(`링크 목록을 불러오지 못했습니다: ${linkResult.error.message}`);
  }

  const folders = folderResult.data.map((f) => ({ id: String(f.id), name: f.name, count: 0 }));
  const links = linkResult.data.map(toLinkItem);

  return (
    // key가 사용자마다 달라서, 계정이 바뀌면 이전 계정의 상태를 버리고 처음부터 다시 시작한다
    <FolderProvider key={userId} userId={userId} initialFolders={folders} initialLinks={links}>
      {children}
    </FolderProvider>
  );
}
