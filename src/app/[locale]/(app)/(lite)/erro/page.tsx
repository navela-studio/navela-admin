"use client";

import { useTranslations } from "next-intl";
import { Mark } from "@/components/brand/mark";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";

export default function ServerErrorPreview() {
  const t = useTranslations("errors");
  return (
    <div className="grid place-items-center py-16">
      <div className="grid max-w-md justify-items-center gap-5 text-center">
        <Mark />
        <p className="font-heading text-6xl tracking-tight text-primary">500</p>
        <div className="grid gap-2">
          <h1 className="font-heading text-3xl tracking-tight">{t("serverTitle")}</h1>
          <p className="text-sm leading-6 text-muted-foreground">{t("serverBody")}</p>
        </div>
        <Button asChild>
          <Link href="/dashboard">{t("goDashboard")}</Link>
        </Button>
      </div>
    </div>
  );
}
