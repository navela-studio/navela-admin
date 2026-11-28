"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { maskMoneyInput, centsFromDigits } from "@/lib/br/currency";
import {
  isCompleteCep,
  isValidCnpj,
  isValidCpf,
  isValidPhoneBr,
  maskCep,
  maskCnpj,
  maskCpf,
  maskPhoneBr,
  onlyDigits,
} from "@/lib/br/documents";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function Hint({ error, hint }: { error?: string; hint?: string }) {
  if (error) return <p className="text-xs text-destructive">{error}</p>;
  if (hint) return <p className="text-xs text-muted-foreground">{hint}</p>;
  return null;
}

function Shell({
  id,
  label,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      {children}
      <Hint error={error} hint={hint} />
    </div>
  );
}

export function InputCpf({
  id = "cpf",
  value,
  onValueChange,
}: {
  id?: string;
  value: string;
  onValueChange: (value: string) => void;
}) {
  const t = useTranslations("br");
  const digits = onlyDigits(value);
  const error = digits.length === 11 && !isValidCpf(digits) ? t("cpfInvalid") : undefined;
  return (
    <Shell id={id} label={t("cpf")} error={error} hint={t("cpfHint")}>
      <Input
        id={id}
        inputMode="numeric"
        autoComplete="off"
        value={maskCpf(value)}
        aria-invalid={Boolean(error)}
        onChange={(event) => onValueChange(onlyDigits(event.target.value))}
        className="h-10"
      />
    </Shell>
  );
}

export function InputCnpj({
  id = "cnpj",
  value,
  onValueChange,
}: {
  id?: string;
  value: string;
  onValueChange: (value: string) => void;
}) {
  const t = useTranslations("br");
  const digits = onlyDigits(value);
  const error = digits.length === 14 && !isValidCnpj(digits) ? t("cnpjInvalid") : undefined;
  return (
    <Shell id={id} label={t("cnpj")} error={error} hint={t("cnpjHint")}>
      <Input
        id={id}
        inputMode="numeric"
        autoComplete="off"
        value={maskCnpj(value)}
        aria-invalid={Boolean(error)}
        onChange={(event) => onValueChange(onlyDigits(event.target.value))}
        className="h-10"
      />
    </Shell>
  );
}

export type CepAddress = {
  street: string;
  neighborhood: string;
  city: string;
  state: string;
};

export function InputCep({
  id = "cep",
  value,
  onValueChange,
  onAddress,
}: {
  id?: string;
  value: string;
  onValueChange: (value: string) => void;
  onAddress?: (address: CepAddress) => void;
}) {
  const t = useTranslations("br");
  const [error, setError] = useState<string>();
  const [loading, setLoading] = useState(false);

  async function lookup(digits: string) {
    if (!isCompleteCep(digits)) return;
    setLoading(true);
    setError(undefined);
    try {
      const response = await fetch(`/api/cep/${digits}`);
      const body = (await response.json()) as CepAddress & { error?: string };
      if (!response.ok) {
        setError(body.error === "not_found" ? t("cepMissing") : t("cepUnavailable"));
        return;
      }
      onAddress?.(body);
    } catch {
      setError(t("cepUnavailable"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <Shell id={id} label={t("cep")} error={error} hint={loading ? t("cepLoading") : t("cepHint")}>
      <Input
        id={id}
        inputMode="numeric"
        autoComplete="postal-code"
        value={maskCep(value)}
        aria-invalid={Boolean(error)}
        onChange={(event) => onValueChange(onlyDigits(event.target.value))}
        onBlur={() => void lookup(onlyDigits(value))}
        className="h-10"
      />
    </Shell>
  );
}

export function InputPhoneBr({
  id = "phone",
  value,
  onValueChange,
}: {
  id?: string;
  value: string;
  onValueChange: (value: string) => void;
}) {
  const t = useTranslations("br");
  const digits = onlyDigits(value);
  const error =
    (digits.length === 10 || digits.length === 11) && !isValidPhoneBr(digits)
      ? t("phoneInvalid")
      : undefined;
  return (
    <Shell id={id} label={t("phone")} error={error} hint={t("phoneHint")}>
      <Input
        id={id}
        inputMode="tel"
        autoComplete="tel"
        value={maskPhoneBr(value)}
        aria-invalid={Boolean(error)}
        onChange={(event) => onValueChange(onlyDigits(event.target.value))}
        className="h-10"
      />
    </Shell>
  );
}

export function InputMoneyBr({
  id = "amount",
  cents,
  onCentsChange,
  currency = "BRL",
}: {
  id?: string;
  cents: number;
  onCentsChange: (cents: number) => void;
  currency?: string;
}) {
  const t = useTranslations("br");
  const locale = useLocale();
  return (
    <Shell id={id} label={t("money")} hint={t("moneyHint")}>
      <Input
        id={id}
        inputMode="numeric"
        value={maskMoneyInput(cents, locale, currency)}
        onChange={(event) => onCentsChange(centsFromDigits(event.target.value))}
        className="h-10"
      />
    </Shell>
  );
}
