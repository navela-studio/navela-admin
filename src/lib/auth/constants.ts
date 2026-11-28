export const SESSION_COOKIE = "navela_session";

export const DEMO_ACCOUNTS = [
  {
    id: "usr_ana",
    name: "Ana Costa",
    email: "ana.costa@demo.navela",
    role: "admin",
  },
  {
    id: "usr_bruno",
    name: "Bruno Lima",
    email: "bruno.lima@demo.navela",
    role: "member",
  },
  {
    id: "usr_camila",
    name: "Camila Rocha",
    email: "camila.rocha@demo.navela",
    role: "billing",
  },
] as const;

export const DEMO_PASSWORD = "navela-demo";

export const APP_PATHS = [
  "/dashboard",
  "/users",
  "/forms",
  "/settings",
  "/profile",
  "/billing",
  "/blank",
  "/empty",
  "/lgpd",
  "/pagamentos",
  "/notas",
  "/analytics",
  "/crm",
  "/loja",
  "/financeiro",
  "/kanban",
  "/faturas",
  "/papeis",
  "/onboarding",
  "/auditoria",
  "/manutencao",
  "/erro",
] as const;
