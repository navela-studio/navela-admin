"use client";

import { createContext, use, useState } from "react";
import { useTranslations } from "next-intl";
import type { PublicUser } from "@/lib/auth/types";
import { CommandPalette } from "./command-palette";
import { ConsentBanner } from "./consent-banner";
import { SidebarFrame, SidebarNav } from "./sidebar";
import { Topbar, useCollapsedSidebar } from "./topbar";

const UserContext = createContext<PublicUser | null>(null);

export function useSessionUser() {
  const user = use(UserContext);
  if (!user) throw new Error("useSessionUser must render inside the app shell");
  return user;
}

export function AppShell({
  user,
  children,
}: {
  user: PublicUser;
  children: React.ReactNode;
}) {
  const { collapsed, toggle } = useCollapsedSidebar();
  const [commandOpen, setCommandOpen] = useState(false);

  return (
    <UserContext value={user}>
    <div className="flex min-h-svh bg-background">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-card focus:px-3 focus:py-2 focus:ring-2 focus:ring-ring"
      >
        <SkipLabel />
      </a>
      <div className="sticky top-0 hidden h-svh lg:block">
        <SidebarFrame collapsed={collapsed} onToggle={toggle}>
          <SidebarNav collapsed={collapsed} />
        </SidebarFrame>
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar user={user} onSearch={() => setCommandOpen(true)} />
        <main id="content" tabIndex={-1} className="flex-1 px-4 py-6 outline-none sm:px-6 lg:px-8">
          <div className="mx-auto grid w-full max-w-6xl gap-6">{children}</div>
        </main>
      </div>
      <ConsentBanner />
      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />
    </div>
    </UserContext>
  );
}

function SkipLabel() {
  const t = useTranslations("shell");
  return t("skip");
}
