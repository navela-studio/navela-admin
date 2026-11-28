export type NavIconName =
  | "dashboard"
  | "users"
  | "forms"
  | "billing"
  | "blank"
  | "empty"
  | "settings"
  | "profile"
  | "lgpd"
  | "payments"
  | "nfe"
  | "analytics"
  | "crm"
  | "commerce"
  | "finance"
  | "kanban"
  | "roles"
  | "invoices"
  | "onboarding"
  | "audit"
  | "maintenance";

export type NavItem = {
  href: string;
  labelKey: string;
  icon: NavIconName;
  tier: "lite" | "pro";
};

export type NavGroup = {
  id: "general" | "product" | "brasil" | "account";
  labelKey: string;
  items: NavItem[];
};

export const navGroups: NavGroup[] = [
  {
    id: "general",
    labelKey: "general",
    items: [
      { href: "/dashboard", labelKey: "dashboard", icon: "dashboard", tier: "lite" },
      { href: "/users", labelKey: "users", icon: "users", tier: "lite" },
      { href: "/forms", labelKey: "forms", icon: "forms", tier: "lite" },
      { href: "/billing", labelKey: "billing", icon: "billing", tier: "lite" },
      { href: "/blank", labelKey: "blank", icon: "blank", tier: "lite" },
      { href: "/empty", labelKey: "empty", icon: "empty", tier: "lite" },
    ],
  },
  {
    id: "product",
    labelKey: "product",
    items: [
      { href: "/analytics", labelKey: "analytics", icon: "analytics", tier: "pro" },
      { href: "/crm", labelKey: "crm", icon: "crm", tier: "pro" },
      { href: "/loja", labelKey: "commerce", icon: "commerce", tier: "pro" },
      { href: "/kanban", labelKey: "kanban", icon: "kanban", tier: "pro" },
      { href: "/faturas", labelKey: "invoices", icon: "invoices", tier: "pro" },
      { href: "/papeis", labelKey: "roles", icon: "roles", tier: "pro" },
      { href: "/onboarding", labelKey: "onboarding", icon: "onboarding", tier: "pro" },
      { href: "/auditoria", labelKey: "audit", icon: "audit", tier: "pro" },
      { href: "/manutencao", labelKey: "maintenance", icon: "maintenance", tier: "pro" },
    ],
  },
  {
    id: "brasil",
    labelKey: "brasil",
    items: [
      { href: "/financeiro", labelKey: "finance", icon: "finance", tier: "pro" },
      { href: "/pagamentos", labelKey: "payments", icon: "payments", tier: "pro" },
      { href: "/notas", labelKey: "nfe", icon: "nfe", tier: "pro" },
      { href: "/lgpd", labelKey: "lgpd", icon: "lgpd", tier: "pro" },
    ],
  },
  {
    id: "account",
    labelKey: "account",
    items: [
      { href: "/settings", labelKey: "settings", icon: "settings", tier: "lite" },
      { href: "/profile", labelKey: "profile", icon: "profile", tier: "lite" },
    ],
  },
];

export const commandPaths = navGroups.flatMap((group) => group.items);
