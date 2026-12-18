import AppShell from "@/components/layout/AppShell";
import AllLinks from "@/components/links/AllLinks";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata("모든 링크", "저장한 모든 링크를 한곳에서 확인하세요.");

export default function Home() {
  return (
    <AppShell allActive>
      <AllLinks />
    </AppShell>
  );
}
