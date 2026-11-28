import "server-only";

import { hasLocale } from "next-intl";
import { getLocale } from "next-intl/server";
import { redirect } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { readCurrentUser } from "./session";

export async function requireUser() {
  const user = await readCurrentUser();
  if (!user) {
    const current = await getLocale();
    const locale = hasLocale(routing.locales, current) ? current : routing.defaultLocale;
    redirect({ href: "/login", locale });
  }
  return user!;
}
