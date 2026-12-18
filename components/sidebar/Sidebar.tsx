"use client";

import Link from "next/link";
import { useFolders } from "@/components/folders/FolderProvider";
import FolderList from "./FolderList";
import LogoutButton from "./LogoutButton";
import SidebarItem from "./SidebarItem";

type Props = {
  allActive?: boolean;
  activeFolderId?: string;
};

export default function Sidebar({ allActive = false, activeFolderId }: Props) {
  const { folders, links } = useFolders();
  const foldersWithCount = folders.map((f) => ({
    ...f,
    count: links.filter((l) => l.folderId === f.id).length,
  }));

  return (
    <aside className="sticky top-12 hidden h-[calc(100vh-3rem)] w-60 shrink-0 flex-col self-start overflow-y-auto gap-6 border-r border-[var(--border)] p-4 md:flex">
      <SidebarItem href="/" label="All" count={links.length} active={allActive} />
      <FolderList folders={foldersWithCount} activeFolderId={activeFolderId} />
      <div className="mt-auto flex flex-col">
        <LogoutButton />
        <Link
          href="/privacy"
          className="item-hover rounded-md px-3 py-2 text-xs text-[var(--text-sub)]"
        >
          개인정보 처리방침
        </Link>
      </div>
    </aside>
  );
}
