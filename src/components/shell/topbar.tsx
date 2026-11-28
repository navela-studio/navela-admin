"use client";

import { useState } from "react";
import { ChevronsUpDown, LogOut, Menu, Search } from "lucide-react";
import { useTranslations } from "next-intl";
import { logoutAction } from "@/lib/auth/actions";
import type { PublicUser } from "@/lib/auth/types";
import { useLocale } from "next-intl";
import { useHydrated } from "@/lib/use-hydrated";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { LocaleSwitcher } from "./locale-switcher";
import { PaletteToggle } from "./palette-toggle";
import { SidebarFrame, SidebarNav } from "./sidebar";
import { ThemeToggle } from "./theme-toggle";

export function Topbar({
  user,
  onSearch,
}: {
  user: PublicUser;
  onSearch: () => void;
}) {
  const t = useTranslations("shell");
  const nav = useTranslations("nav");
  const locale = useLocale();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-border/80 bg-background/90 px-3 backdrop-blur sm:px-4">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="lg:hidden"
        onClick={() => setOpen(true)}
        aria-label={t("openMenu")}
      >
        <Menu />
      </Button>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="w-[260px] bg-sidebar p-0 text-sidebar-foreground sm:max-w-none" showCloseButton>
          <SheetTitle className="sr-only">{t("menu")}</SheetTitle>
          <SidebarFrame collapsed={false}>
            <SidebarNav onNavigate={() => setOpen(false)} />
          </SidebarFrame>
        </SheetContent>
      </Sheet>
      <button
        type="button"
        onClick={onSearch}
        aria-keyshortcuts="Control+K Meta+K"
        className="flex h-9 max-w-md flex-1 items-center gap-2 rounded-lg border border-border bg-card px-3 text-left text-sm text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        <Search className="size-4" />
        <span className="flex-1 truncate">{t("search")}</span>
        <kbd className="hidden rounded-md border border-border px-1.5 py-0.5 text-[10px] tracking-wide sm:inline">
          ⌘K
        </kbd>
      </button>
      <LocaleSwitcher />
      <PaletteToggle />
      <ThemeToggle />
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button type="button" variant="outline" className="h-9 gap-2 px-2" aria-label={user.name}>
            <span aria-hidden className="grid size-6 place-items-center rounded-full bg-primary text-[11px] font-medium text-primary-foreground">
              {initials(user.name)}
            </span>
            <span className="hidden max-w-32 truncate text-left sm:block">{user.name}</span>
            <ChevronsUpDown className="size-3.5 opacity-60" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel>
            <span className="block truncate">{user.name}</span>
            <span className="block truncate text-xs font-normal text-muted-foreground">{user.email}</span>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link href="/profile">{nav("profile")}</Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/settings">{nav("settings")}</Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <form action={logoutAction} className="w-full">
              <input type="hidden" name="locale" value={locale} />
              <button type="submit" className="flex w-full items-center gap-2">
                <LogOut className="size-4" />
                {t("logout")}
              </button>
            </form>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0] ?? "")
    .join("")
    .toUpperCase();
}

export function useCollapsedSidebar() {
  const hydrated = useHydrated();
  const [override, setOverride] = useState<boolean | null>(null);
  const collapsed =
    override ?? (hydrated && window.localStorage.getItem("navela-sidebar") === "collapsed");

  function toggle() {
    const next = !collapsed;
    window.localStorage.setItem("navela-sidebar", next ? "collapsed" : "open");
    setOverride(next);
  }

  return { collapsed, toggle };
}
