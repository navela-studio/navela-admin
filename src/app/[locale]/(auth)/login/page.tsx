"use client";

import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { loginAction, type AuthFormState, type FieldCode } from "@/lib/auth/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function fieldMessage(
  code: FieldCode | undefined,
  t: (key: "required" | "invalid" | "min" | "mismatch") => string,
) {
  return code ? t(code) : undefined;
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}

function LoginForm() {
  const t = useTranslations("auth");
  const fields = useTranslations("fields");
  const locale = useLocale();
  const search = useSearchParams();
  const [state, action, pending] = useActionState<AuthFormState | undefined, FormData>(
    loginAction,
    undefined,
  );

  return (
    <form action={action} className="grid gap-6">
      <div className="grid gap-2">
        <h1 className="font-heading text-4xl tracking-tight">{t("loginTitle")}</h1>
        <p className="text-sm leading-6 text-muted-foreground">{t("loginBody")}</p>
      </div>
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="next" value={search.get("next") ?? ""} />
      <div className="grid gap-4">
        <div className="grid gap-1.5">
          <Label htmlFor="email">{t("email")}</Label>
          <Input id="email" name="email" type="email" autoComplete="email" required className="h-10" />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="password">{t("password")}</Label>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            className="h-10"
            aria-describedby={fieldMessage(state?.fields?.password, fields) ? "password-error" : undefined}
            aria-invalid={Boolean(fieldMessage(state?.fields?.password, fields))}
          />
          {fieldMessage(state?.fields?.password, fields) ? (
            <p id="password-error" className="text-xs text-destructive">{fieldMessage(state?.fields?.password, fields)}</p>
          ) : null}
        </div>
      </div>
      {state?.error === "invalid" ? (
        <p className="text-sm text-destructive" role="alert">{t("invalid")}</p>
      ) : null}
      <Button type="submit" size="lg" className="h-10" disabled={pending}>
        {pending ? t("submitting") : t("loginSubmit")}
      </Button>
      <div className="flex items-center justify-between text-sm">
        <Link href="/forgot-password" className="text-primary underline-offset-4 hover:underline">
          {t("forgot")}
        </Link>
        <Link href="/register" className="text-muted-foreground underline-offset-4 hover:underline">
          {t("needAccount")}
        </Link>
      </div>
      <div className="rounded-xl bg-muted/70 p-4 text-sm leading-6 text-muted-foreground">
        <p className="font-medium text-foreground">{t("demoTitle")}</p>
        <p>{t("demoBody")}</p>
      </div>
    </form>
  );
}
