"use client";

import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { EmptyState, type EmptyIcon } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";

const examples: { id: "customers" | "search" | "inbox" | "files" | "chart"; icon: EmptyIcon }[] = [
  { id: "customers", icon: "users" },
  { id: "search", icon: "search" },
  { id: "inbox", icon: "inbox" },
  { id: "files", icon: "files" },
  { id: "chart", icon: "chart" },
];

export default function EmptyCatalogPage() {
  const t = useTranslations("empty");

  return (
    <div className="grid gap-6">
      <PageHeader title={t("title")} description={t("description")} />
      <div className="grid gap-4 lg:grid-cols-2">
        {examples.map((example) => (
          <article key={example.id} className="overflow-hidden rounded-2xl bg-card ring-1 ring-foreground/10">
            <p className="border-b border-border px-5 py-3 text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase">
              {t(`${example.id}.label`)}
            </p>
            <EmptyState
              icon={example.icon}
              title={t(`${example.id}.title`)}
              description={t(`${example.id}.body`)}
              action={t(`${example.id}.action`)}
              onAction={() => toast(t("demo"))}
            />
          </article>
        ))}
      </div>
    </div>
  );
}
