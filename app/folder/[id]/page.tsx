import AppShell from "@/components/layout/AppShell";
import FolderView from "@/components/folders/FolderView";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata("폴더", "폴더에 저장된 링크를 확인하세요.");

export default async function FolderPage({ params }: PageProps<"/folder/[id]">) {
  const { id } = await params;

  return (
    <AppShell activeFolderId={id}>
      <FolderView folderId={id} />
    </AppShell>
  );
}
