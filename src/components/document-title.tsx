"use client";

import { useLayoutEffect } from "react";
import { useTranslations } from "next-intl";
import { usePathname } from "@/i18n/navigation";

const routes = [
  { path: "/lgpd/solicitacao", namespace: "nav", key: "lgpd" },
  { path: "/forgot-password", namespace: "auth", key: "forgotTitle" },
  { path: "/reset-password", namespace: "auth", key: "resetTitle" },
  { path: "/register", namespace: "auth", key: "registerTitle" },
  { path: "/login", namespace: "auth", key: "loginTitle" },
  { path: "/dashboard", namespace: "nav", key: "dashboard" },
  { path: "/users", namespace: "nav", key: "users" },
  { path: "/forms", namespace: "nav", key: "forms" },
  { path: "/billing", namespace: "nav", key: "billing" },
  { path: "/blank", namespace: "nav", key: "blank" },
  { path: "/empty", namespace: "nav", key: "empty" },
  { path: "/settings", namespace: "nav", key: "settings" },
  { path: "/profile", namespace: "nav", key: "profile" },
  { path: "/lgpd", namespace: "nav", key: "lgpd" },
  { path: "/pagamentos", namespace: "nav", key: "payments" },
  { path: "/notas", namespace: "nav", key: "nfe" },
  { path: "/analytics", namespace: "nav", key: "analytics" },
  { path: "/crm", namespace: "nav", key: "crm" },
  { path: "/loja", namespace: "nav", key: "commerce" },
  { path: "/financeiro", namespace: "nav", key: "finance" },
  { path: "/kanban", namespace: "nav", key: "kanban" },
  { path: "/papeis", namespace: "nav", key: "roles" },
  { path: "/faturas", namespace: "nav", key: "invoices" },
  { path: "/onboarding", namespace: "nav", key: "onboarding" },
  { path: "/auditoria", namespace: "nav", key: "audit" },
  { path: "/manutencao", namespace: "nav", key: "maintenance" },
  { path: "/erro", namespace: "errors", key: "serverTitle" },
] as const;

export function DocumentTitle() {
  const pathname = usePathname();
  const nav = useTranslations("nav");
  const auth = useTranslations("auth");
  const errors = useTranslations("errors");

  useLayoutEffect(() => {
    const match = routes.find((route) => pathname === route.path || pathname.startsWith(`${route.path}/`));
    const label = !match
      ? ""
      : match.namespace === "nav"
        ? nav(match.key)
        : match.namespace === "auth"
          ? auth(match.key)
          : errors(match.key);
    document.title = label ? `${label} · Navela Admin` : "Navela Admin";
  }, [pathname, nav, auth, errors]);

  return null;
}
