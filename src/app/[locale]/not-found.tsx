"use client";

import { useTranslations } from "next-intl";
import { StatusScreen } from "@/components/status-screen";

export default function NotFound() {
  const t = useTranslations("errors");
  return (
    <StatusScreen
      code="404"
      title={t("notFoundTitle")}
      description={t("notFoundBody")}
      action={t("goDashboard")}
      href="/dashboard"
    />
  );
}
