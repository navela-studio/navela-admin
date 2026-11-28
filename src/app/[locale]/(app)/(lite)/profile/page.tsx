"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { useEffect } from "react";
import { PageHeader } from "@/components/page-header";
import { useSessionUser } from "@/components/shell/app-shell";
import { changePasswordAction, updateProfileAction, type AuthFormState } from "@/lib/auth/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatDate } from "@/lib/format";
import { useLocale } from "next-intl";

export default function ProfilePage() {
  const t = useTranslations("profile");
  const auth = useTranslations("auth");
  const fields = useTranslations("fields");
  const user = useSessionUser();
  const locale = useLocale();
  const [profile, profileAction, profilePending] = useActionState<AuthFormState | undefined, FormData>(
    updateProfileAction,
    undefined,
  );
  const [password, passwordAction, passwordPending] = useActionState<AuthFormState | undefined, FormData>(
    changePasswordAction,
    undefined,
  );

  useEffect(() => {
    if (profile?.ok) toast.success(t("saved"));
  }, [profile, t]);

  useEffect(() => {
    if (password?.ok) toast.success(t("passwordSaved"));
  }, [password, t]);

  return (
    <div className="grid gap-6">
      <PageHeader title={t("title")} description={t("description")} />
      <section className="flex items-center gap-4 rounded-2xl bg-card p-5 ring-1 ring-foreground/10">
        <span className="grid size-14 place-items-center rounded-full bg-primary font-heading text-xl text-primary-foreground">
          {user.name.slice(0, 1)}
        </span>
        <div>
          <p className="font-heading text-2xl">{user.name}</p>
          <p className="text-sm text-muted-foreground">{user.email}</p>
          <p className="text-xs text-muted-foreground">{t(`roles.${user.role}`)} · {formatDate(user.createdAt, locale)}</p>
        </div>
      </section>
      <form action={profileAction} className="grid max-w-lg gap-4 rounded-2xl bg-card p-5 ring-1 ring-foreground/10">
        <h2 className="font-heading text-xl">{t("identity")}</h2>
        <div className="grid gap-1.5">
          <Label htmlFor="name">{auth("name")}</Label>
          <Input id="name" name="name" defaultValue={user.name} className="h-10" />
          {profile?.fields?.name ? <p className="text-xs text-destructive">{fields(profile.fields.name)}</p> : null}
        </div>
        <Button type="submit" className="h-10 w-fit" disabled={profilePending}>{t("save")}</Button>
      </form>
      <form action={passwordAction} className="grid max-w-lg gap-4 rounded-2xl bg-card p-5 ring-1 ring-foreground/10">
        <h2 className="font-heading text-xl">{t("password")}</h2>
        <div className="grid gap-1.5">
          <Label htmlFor="current">{t("current")}</Label>
          <Input id="current" name="current" type="password" required className="h-10" />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="password">{auth("password")}</Label>
          <Input id="password" name="password" type="password" required className="h-10" />
          {password?.fields?.password ? <p className="text-xs text-destructive">{fields(password.fields.password)}</p> : null}
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="confirm">{auth("confirm")}</Label>
          <Input id="confirm" name="confirm" type="password" required className="h-10" />
          {password?.fields?.confirm ? <p className="text-xs text-destructive">{fields(password.fields.confirm)}</p> : null}
        </div>
        {password?.error === "invalid" ? <p className="text-sm text-destructive">{t("passwordInvalid")}</p> : null}
        <Button type="submit" variant="outline" className="h-10 w-fit" disabled={passwordPending}>{t("updatePassword")}</Button>
      </form>
    </div>
  );
}
