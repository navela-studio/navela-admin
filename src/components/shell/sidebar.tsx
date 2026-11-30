"use client";

import {
  BarChart3,
  Columns3,
  Construction,
  Contact,
  CreditCard,
  FileText,
  KeyRound,
  Landmark,
  Layers,
  LayoutDashboard,
  ListChecks,
  Receipt,
  ScrollText,
  Settings,
  Shield,
  ShoppingBag,
  SquareDashed,
  TextCursorInput,
  UserRound,
  Users,
  QrCode,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Mark, Wordmark } from "@/components/brand/mark";
import { Link, usePathname } from "@/i18n/navigation";
import type { NavIconName, NavItem } from "@/lib/nav";
import { navGroups } from "@/lib/nav";
import { kitTier } from "@/lib/tier";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const icons: Record<NavIconName, LucideIcon> = {
  dashboard: LayoutDashboard,
  users: Users,
  forms: TextCursorInput,
  billing: CreditCard,
  blank: SquareDashed,
  empty: Layers,
  settings: Settings,
  profile: UserRound,
  lgpd: Shield,
  payments: QrCode,
  nfe: FileText,
  analytics: BarChart3,
  crm: Contact,
  commerce: ShoppingBag,
  finance: Landmark,
  kanban: Columns3,
  roles: KeyRound,
  invoices: Receipt,
  onboarding: ListChecks,
  audit: ScrollText,
  maintenance: Construction,
};

export function isNavActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SidebarNav({
  collapsed = false,
  onNavigate,
}: {
  collapsed?: boolean;
  onNavigate?: () => void;
}) {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const tier = kitTier();

  return (
    <nav aria-label={t("primary")} className="grid gap-5">
      {navGroups.map((group) => {
        const items = group.items.filter((item) => item.tier === "lite" || tier === "pro");
        if (items.length === 0) return null;
        return (
          <div key={group.id} className="grid gap-1">
            <p className={cn("px-2.5 text-[11px] font-medium tracking-[0.14em] text-sidebar-foreground/75 uppercase", collapsed && "sr-only")}>
              {t(group.labelKey)}
            </p>
            {items.map((item) => (
              <NavLink
                key={item.href}
                item={item}
                label={t(item.labelKey)}
                active={isNavActive(pathname, item.href)}
                collapsed={collapsed}
                proLabel={t("pro")}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        );
      })}
    </nav>
  );
}

function NavLink({
  item,
  label,
  active,
  collapsed,
  proLabel,
  onNavigate,
}: {
  item: NavItem;
  label: string;
  active: boolean;
  collapsed: boolean;
  proLabel: string;
  onNavigate?: () => void;
}) {
  const Icon = icons[item.icon];
  return (
    <Link
      href={item.href}
      title={collapsed ? label : undefined}
      aria-current={active ? "page" : undefined}
      onClick={onNavigate}
      className={cn(
        "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-sidebar-foreground/80 transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring focus-visible:outline-none",
        active && "bg-sidebar-accent text-sidebar-foreground shadow-[inset_2px_0_0_0_var(--sidebar-primary)]",
        collapsed && "justify-center px-0",
      )}
    >
      <Icon className="size-4 shrink-0" />
      <span className={cn("truncate", collapsed && "sr-only")}>{label}</span>
      {item.tier === "pro" && !collapsed ? (
        <span className="ml-auto rounded-full bg-sidebar-primary/20 px-1.5 py-0.5 text-[10px] font-medium tracking-wide text-sidebar-primary">
          {proLabel}
        </span>
      ) : null}
    </Link>
  );
}

export function SidebarFrame({
  collapsed,
  onToggle,
  children,
}: {
  collapsed: boolean;
  onToggle?: () => void;
  children: React.ReactNode;
}) {
  const t = useTranslations("nav");
  const tier = kitTier();
  return (
    <aside
      className={cn(
        "flex h-svh shrink-0 flex-col bg-sidebar text-sidebar-foreground",
        collapsed ? "w-[72px]" : "w-[248px]",
      )}
    >
      <div className={cn("flex items-center gap-2.5 px-4 py-5", collapsed && "justify-center px-2")}>
        <Mark className="size-8" />
        <Wordmark className={cn(collapsed && "sr-only")} />
      </div>
      <div className="flex-1 overflow-y-auto px-3 pb-4">{children}</div>
      <div className="grid gap-2 border-t border-sidebar-border p-3">
        <p className={cn("px-2 text-[11px] text-sidebar-foreground/75", collapsed && "sr-only")}>
          {t("studio")}
          {tier === "pro" ? " · Pro" : ""}
        </p>
        {onToggle ? (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onToggle}
            className="text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-foreground"
          >
            {collapsed ? t("expand") : t("collapse")}
          </Button>
        ) : null}
      </div>
    </aside>
  );
}
