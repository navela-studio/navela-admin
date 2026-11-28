"use client";

import { useTranslations } from "next-intl";
import { PageHeader } from "@/components/page-header";

export default function BlankPage() {
  const t = useTranslations("blank");

  return (
    <div className="grid gap-6">
      <PageHeader title={t("title")} description={t("description")} />
      <div className="grid min-h-80 place-items-center rounded-2xl border border-dashed border-border bg-card/50 px-6 py-16 text-center">
        <div className="grid max-w-md gap-2">
          <p className="font-heading text-2xl tracking-tight">{t("canvas")}</p>
          <p className="text-sm leading-6 text-muted-foreground">{t("hint")}</p>
        </div>
      </div>
    </div>
  );
}
