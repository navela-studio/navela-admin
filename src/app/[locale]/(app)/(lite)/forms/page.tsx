"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { PageHeader } from "@/components/page-header";
import {
  InputCep,
  InputCnpj,
  InputCpf,
  InputMoneyBr,
  InputPhoneBr,
} from "@/components/br/inputs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { isValidCnpj, isValidCpf, isValidPhoneBr, maskCep, maskCnpj, maskCpf, maskPhoneBr, cnpjFromBase } from "@/lib/br/documents";
import { formatMoney } from "@/lib/format";
import { useLocale } from "next-intl";

export default function FormsPage() {
  const t = useTranslations("forms");
  const locale = useLocale();
  const [kind, setKind] = useState<"pf" | "pj">("pj");
  const [name, setName] = useState("Oficina Leme");
  const [email, setEmail] = useState("financeiro@oficinaleme.example");
  const [cpf, setCpf] = useState("");
  const [cnpj, setCnpj] = useState(cnpjFromBase("458201730001"));
  const [phone, setPhone] = useState("11987654321");
  const [cep, setCep] = useState("01310100");
  const [street, setStreet] = useState("Avenida Paulista");
  const [neighborhood, setNeighborhood] = useState("Bela Vista");
  const [city, setCity] = useState("São Paulo");
  const [state, setState] = useState("SP");
  const [cents, setCents] = useState(149000);

  const documentOk = kind === "pf" ? isValidCpf(cpf) : isValidCnpj(cnpj);

  return (
    <div className="grid gap-6">
      <PageHeader title={t("title")} description={t("description")} />
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.3fr)_minmax(280px,0.7fr)]">
        <form
          className="grid gap-5 rounded-2xl bg-card p-5 ring-1 ring-foreground/10"
          onSubmit={(event) => {
            event.preventDefault();
            toast.success(t("saved"));
          }}
        >
          <div className="flex gap-2">
            {(["pj", "pf"] as const).map((item) => (
              <Button key={item} type="button" variant={kind === item ? "default" : "outline"} onClick={() => setKind(item)}>
                {t(item)}
              </Button>
            ))}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-1.5">
              <Label htmlFor="customer-name">{t("name")}</Label>
              <Input id="customer-name" value={name} onChange={(event) => setName(event.target.value)} className="h-10" />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="customer-email">{t("email")}</Label>
              <Input id="customer-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="h-10" />
            </div>
            {kind === "pf" ? <InputCpf value={cpf} onValueChange={setCpf} /> : <InputCnpj value={cnpj} onValueChange={setCnpj} />}
            <InputPhoneBr value={phone} onValueChange={setPhone} />
            <InputCep
              value={cep}
              onValueChange={setCep}
              onAddress={(address) => {
                setStreet(address.street);
                setNeighborhood(address.neighborhood);
                setCity(address.city);
                setState(address.state);
              }}
            />
            <InputMoneyBr cents={cents} onCentsChange={setCents} />
            <div className="grid gap-1.5 sm:col-span-2">
              <Label htmlFor="street">{t("street")}</Label>
              <Input id="street" value={street} onChange={(event) => setStreet(event.target.value)} className="h-10" />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="neighborhood">{t("neighborhood")}</Label>
              <Input id="neighborhood" value={neighborhood} onChange={(event) => setNeighborhood(event.target.value)} className="h-10" />
            </div>
            <div className="grid gap-4 sm:grid-cols-[1fr_5rem]">
              <div className="grid gap-1.5">
                <Label htmlFor="city">{t("city")}</Label>
                <Input id="city" value={city} onChange={(event) => setCity(event.target.value)} className="h-10" />
              </div>
              <div className="grid gap-1.5">
                <Label htmlFor="state">{t("state")}</Label>
                <Input id="state" value={state} onChange={(event) => setState(event.target.value)} maxLength={2} className="h-10 uppercase" />
              </div>
            </div>
          </div>
          <Button type="submit" className="h-10 w-fit" disabled={!documentOk || !isValidPhoneBr(phone)}>
            {t("submit")}
          </Button>
        </form>
        <aside className="h-fit rounded-2xl bg-sidebar p-5 text-sidebar-foreground">
          <p className="text-xs tracking-[0.16em] text-sidebar-primary uppercase">{t("preview")}</p>
          <h2 className="mt-2 font-heading text-2xl">{name || t("unnamed")}</h2>
          <dl className="mt-5 grid gap-3 text-sm">
            <Row label={t("email")} value={email} />
            <Row label={kind === "pf" ? "CPF" : "CNPJ"} value={kind === "pf" ? maskCpf(cpf) : maskCnpj(cnpj)} />
            <Row label={t("phoneLabel")} value={maskPhoneBr(phone)} />
            <Row label="CEP" value={maskCep(cep)} />
            <Row label={t("street")} value={[street, neighborhood, city, state].filter(Boolean).join(", ")} />
            <Row label={t("amount")} value={formatMoney(cents, locale)} />
          </dl>
          <p className="mt-5 text-xs leading-5 text-sidebar-foreground/60">{t("validNote")}</p>
        </aside>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <dt className="text-sidebar-foreground/55">{label}</dt>
      <dd className="text-right">{value || "—"}</dd>
    </div>
  );
}
