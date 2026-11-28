"use client";

import { Suspense, useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { resetPasswordAction, type AuthFormState } from "@/lib/auth/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ResetPasswordPage() {
  return (
    <Suspense>
      <ResetForm />
    </Suspense>
  );
}

function ResetForm() {
  const t = useTranslations("auth");
  const fields = useTranslations("fields");
  const locale = useLocale();
  const token = useSearchParams().get("token") ?? "";
  const [state, action, pending] = useActionState<AuthFormState | undefined, FormData>(
    resetPasswordAction,
    undefined,
  );

  return (
    <form action={action} className="grid gap-6">
      <div className="grid gap-2">
        <h1 className="font-heading text-4xl tracking-tight">{t("resetTitle")}</h1>
        <p className="text-sm leading-6 text-muted-foreground">{t("resetBody")}</p>
      </div>
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="token" value={token} />
      <div className="grid gap-4">
        <div className="grid gap-1.5">
          <Label htmlFor="password">{t("password")}</Label>
          <Input id="password" name="password" type="password" required className="h-10" />
          {state?.fields?.password ? <p className="text-xs text-destructive">{fields(state.fields.password)}</p> : null}
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="confirm">{t("confirm")}</Label>
          <Input id="confirm" name="confirm" type="password" required className="h-10" />
          {state?.fields?.confirm ? <p className="text-xs text-destructive">{fields(state.fields.confirm)}</p> : null}
        </div>
      </div>
      {state?.error === "invalid" ? <p className="text-sm text-destructive">{t("resetInvalid")}</p> : null}
      <Button type="submit" size="lg" className="h-10" disabled={pending || token.length === 0}>
        {pending ? t("submitting") : t("resetSubmit")}
      </Button>
    </form>
  );
}
