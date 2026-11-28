"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { toast } from "sonner";
import { PageHeader } from "@/components/page-header";
import { LocaleSwitcher } from "@/components/shell/locale-switcher";
import { ThemeToggle } from "@/components/shell/theme-toggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useHydrated } from "@/lib/use-hydrated";

type Preferences = {
  workspace: string;
  product: boolean;
  billing: boolean;
  security: boolean;
};

const KEY = "navela-settings";

const initial: Preferences = {
  workspace: "Estúdio Leme",
  product: true,
  billing: true,
  security: false,
};

function readPrefs(): Preferences {
  const raw = window.localStorage.getItem(KEY);
  if (!raw) return initial;
  try {
    return { ...initial, ...(JSON.parse(raw) as Partial<Preferences>) };
  } catch {
    return initial;
  }
}

export default function SettingsPage() {
  const t = useTranslations("settings");
  const locale = useLocale();
  const hydrated = useHydrated();
  const [prefs, setPrefs] = useState<Preferences | null>(null);
  const value = prefs ?? (hydrated ? readPrefs() : initial);

  return (
    <div className="grid gap-6">
      <PageHeader title={t("title")} description={t("description")} />
      <form
        className="grid gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          window.localStorage.setItem(KEY, JSON.stringify(value));
          toast.success(t("saved"));
        }}
      >
        <section className="grid gap-4 rounded-2xl bg-card p-5 ring-1 ring-foreground/10">
          <h2 className="font-heading text-xl">{t("workspace")}</h2>
          <div className="grid gap-1.5 sm:max-w-sm">
            <Label htmlFor="workspace">{t("workspaceName")}</Label>
            <Input
              id="workspace"
              value={value.workspace}
              onChange={(event) => setPrefs({ ...value, workspace: event.target.value })}
              className="h-10"
            />
          </div>
          <p className="text-sm text-muted-foreground">{t("currencyNote")}</p>
        </section>
        <section className="grid gap-4 rounded-2xl bg-card p-5 ring-1 ring-foreground/10">
          <h2 className="font-heading text-xl">{t("preferences")}</h2>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium">{t("language")}</p>
              <p className="text-xs text-muted-foreground">{locale}</p>
            </div>
            <LocaleSwitcher compact={false} />
          </div>
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-medium">{t("theme")}</p>
            <ThemeToggle />
          </div>
        </section>
        <section className="grid gap-4 rounded-2xl bg-card p-5 ring-1 ring-foreground/10">
          <h2 className="font-heading text-xl">{t("notifications")}</h2>
          <Toggle
            label={t("product")}
            checked={value.product}
            onCheckedChange={(product) => setPrefs({ ...value, product })}
          />
          <Toggle
            label={t("billing")}
            checked={value.billing}
            onCheckedChange={(billing) => setPrefs({ ...value, billing })}
          />
          <Toggle
            label={t("security")}
            checked={value.security}
            onCheckedChange={(security) => setPrefs({ ...value, security })}
          />
          <p className="text-xs text-muted-foreground">{t("localNote")}</p>
        </section>
        <Button type="submit" className="h-10 w-fit">{t("save")}</Button>
      </form>
    </div>
  );
}

function Toggle({
  label,
  checked,
  onCheckedChange,
}: {
  label: string;
  checked: boolean;
  onCheckedChange: (value: boolean) => void;
}) {
  return (
    <label className="flex items-center justify-between gap-4 text-sm">
      <span>{label}</span>
      <Switch checked={checked} onCheckedChange={onCheckedChange} />
    </label>
  );
}
