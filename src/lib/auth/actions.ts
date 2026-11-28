"use server";

import { hasLocale } from "next-intl";
import { z } from "zod";
import { redirect } from "@/i18n/navigation";
import { type Locale, routing } from "@/i18n/routing";
import { APP_PATHS } from "./constants";
import { createSession, destroySession, readCurrentUser } from "./session";
import { getAuthAdapter } from "./store";

export type FieldCode = "required" | "invalid" | "min" | "mismatch";

export type AuthFormState = {
  error?: "invalid" | "taken";
  fields?: Partial<Record<"name" | "email" | "password" | "confirm", FieldCode>>;
  resetToken?: string;
  ok?: boolean;
};

const credentials = z.object({
  email: z.email(),
  password: z.string().min(8),
});

const registration = credentials.extend({
  name: z.string().trim().min(2),
  confirm: z.string().min(8),
});

function readLocale(formData: FormData): Locale {
  const value = String(formData.get("locale") ?? "");
  return hasLocale(routing.locales, value) ? value : routing.defaultLocale;
}

function safeNext(value: string) {
  if (!value.startsWith("/") || value.startsWith("//")) return null;
  const path = value.split("?")[0] ?? "";
  if (APP_PATHS.some((item) => path === item || path.startsWith(`${item}/`))) {
    return path;
  }
  return null;
}

function issueCode(issue: z.ZodIssue): FieldCode {
  if (issue.code === "too_small") return "min";
  return "invalid";
}

export async function loginAction(
  _prev: AuthFormState | undefined,
  formData: FormData,
): Promise<AuthFormState> {
  const locale = readLocale(formData);
  const parsed = credentials.safeParse({
    email: String(formData.get("email") ?? "").trim(),
    password: String(formData.get("password") ?? ""),
  });
  if (!parsed.success) return { error: "invalid" };
  const user = await getAuthAdapter().verifyCredentials(
    parsed.data.email,
    parsed.data.password,
  );
  if (!user) return { error: "invalid" };
  await createSession(user);
  redirect({ href: safeNext(String(formData.get("next") ?? "")) ?? "/dashboard", locale });
  return {};
}

export async function registerAction(
  _prev: AuthFormState | undefined,
  formData: FormData,
): Promise<AuthFormState> {
  const locale = readLocale(formData);
  const parsed = registration.safeParse({
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? "").trim(),
    password: String(formData.get("password") ?? ""),
    confirm: String(formData.get("confirm") ?? ""),
  });
  if (!parsed.success) {
    const fields: AuthFormState["fields"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (key === "name" || key === "email" || key === "password" || key === "confirm") {
        fields[key] ??= issueCode(issue);
      }
    }
    return { fields };
  }
  if (parsed.data.password !== parsed.data.confirm) {
    return { fields: { confirm: "mismatch" } };
  }
  const result = await getAuthAdapter().register(parsed.data);
  if ("error" in result) return { error: "taken" };
  await createSession(result.user);
  redirect({ href: "/dashboard", locale });
  return {};
}

export async function logoutAction(formData: FormData) {
  const locale = readLocale(formData);
  await destroySession();
  redirect({ href: "/login", locale });
}

export async function forgotPasswordAction(
  _prev: AuthFormState | undefined,
  formData: FormData,
): Promise<AuthFormState> {
  const email = String(formData.get("email") ?? "").trim();
  if (!z.email().safeParse(email).success) return { fields: { email: "invalid" } };
  const token = await getAuthAdapter().requestPasswordReset(email);
  return { ok: true, resetToken: token ?? undefined };
}

export async function resetPasswordAction(
  _prev: AuthFormState | undefined,
  formData: FormData,
): Promise<AuthFormState> {
  const locale = readLocale(formData);
  const password = String(formData.get("password") ?? "");
  const confirm = String(formData.get("confirm") ?? "");
  const token = String(formData.get("token") ?? "");
  if (password.length < 8) return { fields: { password: "min" } };
  if (password !== confirm) return { fields: { confirm: "mismatch" } };
  const result = await getAuthAdapter().resetPassword(token, password);
  if (result === "invalid") return { error: "invalid" };
  redirect({ href: "/login", locale });
  return {};
}

export async function updateProfileAction(
  _prev: AuthFormState | undefined,
  formData: FormData,
): Promise<AuthFormState> {
  const user = await readCurrentUser();
  if (!user) return { error: "invalid" };
  const name = String(formData.get("name") ?? "").trim();
  if (name.length < 2) return { fields: { name: "min" } };
  await getAuthAdapter().updateProfile(user.id, name);
  return { ok: true };
}

export async function changePasswordAction(
  _prev: AuthFormState | undefined,
  formData: FormData,
): Promise<AuthFormState> {
  const user = await readCurrentUser();
  if (!user) return { error: "invalid" };
  const current = String(formData.get("current") ?? "");
  const password = String(formData.get("password") ?? "");
  const confirm = String(formData.get("confirm") ?? "");
  if (password.length < 8) return { fields: { password: "min" } };
  if (password !== confirm) return { fields: { confirm: "mismatch" } };
  const result = await getAuthAdapter().changePassword(user.id, current, password);
  if (result === "invalid") return { error: "invalid" };
  return { ok: true };
}
