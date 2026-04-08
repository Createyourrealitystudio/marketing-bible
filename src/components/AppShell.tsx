"use client";

import { useState, type ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { MobileHeader } from "./MobileHeader";
import { ReadingProgress } from "./ReadingProgress";

interface PartMeta {
  number: number;
  slug: string;
  shortTitle: string;
  readingMinutes: number;
}

export function AppShell({
  parts,
  children,
}: {
  parts: PartMeta[];
  children: ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="grain">
      <ReadingProgress />
      <div className="flex min-h-dvh">
        <Sidebar
          parts={parts}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        <div className="flex-1 min-w-0 flex flex-col">
          <MobileHeader onMenuToggle={() => setSidebarOpen((o) => !o)} />
          <main className="flex-1">{children}</main>
        </div>
      </div>
    </div>
  );
}
