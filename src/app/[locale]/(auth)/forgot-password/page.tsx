"use client";

import { useActionState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { forgotPasswordAction, type AuthFormState } from "@/lib/auth/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ForgotPasswordPage() {
  const t = useTranslations("auth");
  const fields = useTranslations("fields");
  const locale = useLocale();
  const [state, action, pending] = useActionState<AuthFormState | undefined, FormData>(
    forgotPasswordAction,
    undefined,
  );

  return (
    <form action={action} className="grid gap-6">
      <div className="grid gap-2">
        <h1 className="font-heading text-4xl tracking-tight">{t("forgotTitle")}</h1>
        <p className="text-sm leading-6 text-muted-foreground">{t("forgotBody")}</p>
      </div>
      <input type="hidden" name="locale" value={locale} />
      <div className="grid gap-1.5">
        <Label htmlFor="email">{t("email")}</Label>
        <Input id="email" name="email" type="email" required className="h-10" aria-invalid={Boolean(state?.fields?.email)} />
        {state?.fields?.email ? <p className="text-xs text-destructive">{fields(state.fields.email)}</p> : null}
      </div>
      {state?.ok ? (
        <div className="rounded-xl bg-muted/70 p-4 text-sm leading-6" role="status">
          <p>{t("forgotSent")}</p>
          {state.resetToken ? (
            <p className="mt-2">
              <Link href={`/reset-password?token=${state.resetToken}`} className="text-primary underline-offset-4 hover:underline">
                {t("forgotDemoLink")}
              </Link>
            </p>
          ) : null}
        </div>
      ) : null}
      <Button type="submit" size="lg" className="h-10" disabled={pending}>
        {pending ? t("submitting") : t("forgotSubmit")}
      </Button>
      <Link href="/login" className="text-sm text-muted-foreground underline-offset-4 hover:underline">
        {t("backToLogin")}
      </Link>
    </form>
  );
}
