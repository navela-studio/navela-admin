"use client";

import { Mark, Wordmark } from "@/components/brand/mark";
import { LocaleSwitcher } from "@/components/shell/locale-switcher";
import { useTranslations } from "next-intl";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  const t = useTranslations("auth");
  return (
    <div className="grid min-h-svh lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
      <section className="relative hidden overflow-hidden bg-sidebar text-sidebar-foreground lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div className="pointer-events-none absolute -top-24 right-[-10%] size-80 rounded-full bg-primary/30 blur-3xl" />
        <div className="relative flex items-center gap-3">
          <Mark />
          <Wordmark />
        </div>
        <div className="relative grid max-w-md gap-6">
          <h2 className="font-heading text-4xl leading-tight tracking-tight">{t("panelTitle")}</h2>
          <ul className="grid gap-3 text-sm leading-6 text-sidebar-foreground/75">
            <li>{t("panelOne")}</li>
            <li>{t("panelTwo")}</li>
            <li>{t("panelThree")}</li>
          </ul>
        </div>
        <p className="relative text-xs tracking-wide text-sidebar-foreground/50">{t("studio")}</p>
      </section>
      <section className="flex flex-col px-6 py-8 sm:px-10">
        <div className="mb-10 flex items-center justify-between">
          <div className="flex items-center gap-2 lg:hidden">
            <Mark className="size-7" />
            <Wordmark />
          </div>
          <div className="ml-auto">
            <LocaleSwitcher />
          </div>
        </div>
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center pb-10">{children}</div>
      </section>
    </div>
  );
}
