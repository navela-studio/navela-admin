"use client";

import { useActionState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { registerAction, type AuthFormState } from "@/lib/auth/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function RegisterPage() {
  const t = useTranslations("auth");
  const fields = useTranslations("fields");
  const locale = useLocale();
  const [state, action, pending] = useActionState<AuthFormState | undefined, FormData>(
    registerAction,
    undefined,
  );

  return (
    <form action={action} className="grid gap-6">
      <div className="grid gap-2">
        <h1 className="font-heading text-4xl tracking-tight">{t("registerTitle")}</h1>
        <p className="text-sm leading-6 text-muted-foreground">{t("registerBody")}</p>
      </div>
      <input type="hidden" name="locale" value={locale} />
      <div className="grid gap-4">
        <Field id="name" name="name" label={t("name")} autoComplete="name" error={state?.fields?.name ? fields(state.fields.name) : undefined} />
        <Field id="email" name="email" type="email" label={t("email")} autoComplete="email" error={state?.fields?.email ? fields(state.fields.email) : undefined} />
        <Field id="password" name="password" type="password" label={t("password")} autoComplete="new-password" error={state?.fields?.password ? fields(state.fields.password) : undefined} />
        <Field id="confirm" name="confirm" type="password" label={t("confirm")} autoComplete="new-password" error={state?.fields?.confirm ? fields(state.fields.confirm) : undefined} />
      </div>
      {state?.error === "taken" ? <p className="text-sm text-destructive">{t("taken")}</p> : null}
      <Button type="submit" size="lg" className="h-10" disabled={pending}>
        {pending ? t("submitting") : t("registerSubmit")}
      </Button>
      <p className="text-sm text-muted-foreground">
        {t("haveAccount")}{" "}
        <Link href="/login" className="text-primary underline-offset-4 hover:underline">
          {t("loginSubmit")}
        </Link>
      </p>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  ...props
}: React.ComponentProps<"input"> & { label: string; error?: string }) {
  return (
    <div className="grid gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} required className="h-10" aria-invalid={Boolean(error)} {...props} />
      {error ? <p className="text-xs text-destructive">{error}</p> : null}
    </div>
  );
}
