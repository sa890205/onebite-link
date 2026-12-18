import AppShell from "@/components/layout/AppShell";
import NewLinkForm from "@/components/new-link/NewLinkForm";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata("새 링크", "새 링크를 저장하세요.");

export default function NewLinkPage() {
  return (
    <AppShell>
      <h1 className="mb-8 text-[30px] font-bold leading-[1.2]">새 링크</h1>
      <NewLinkForm />
    </AppShell>
  );
}
