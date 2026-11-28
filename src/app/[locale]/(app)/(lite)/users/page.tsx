"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { EmptyState } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatDate } from "@/lib/format";
import { maskCnpj, maskCpf } from "@/lib/br/documents";
import { customers, type CustomerStatus, type CustomerType } from "@/lib/seed/customers";

const tones = {
  active: "positive",
  invited: "warning",
  suspended: "neutral",
} as const;

export default function UsersPage() {
  const t = useTranslations("users");
  const locale = useLocale();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"all" | CustomerStatus>("all");
  const [type, setType] = useState<"all" | CustomerType>("all");
  const [page, setPage] = useState(1);
  const pageSize = 6;

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return customers.filter((customer) => {
      const haystack = `${customer.name} ${customer.email} ${customer.city} ${customer.document}`.toLowerCase();
      if (needle && !haystack.includes(needle)) return false;
      if (status !== "all" && customer.status !== status) return false;
      if (type !== "all" && customer.type !== type) return false;
      return true;
    });
  }, [query, status, type]);

  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = Math.min(page, pages);
  const rows = filtered.slice((current - 1) * pageSize, current * pageSize);

  return (
    <div className="grid gap-6">
      <PageHeader title={t("title")} description={t("description")} />
      <div className="flex flex-col gap-3 rounded-2xl bg-card p-4 ring-1 ring-foreground/10 sm:flex-row">
        <Input
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setPage(1);
          }}
          placeholder={t("search")}
          aria-label={t("search")}
          className="h-10 sm:max-w-xs"
        />
        <Select
          value={status}
          onValueChange={(value) => {
            setStatus(value as "all" | CustomerStatus);
            setPage(1);
          }}
        >
          <SelectTrigger className="h-10 w-full sm:w-44" aria-label={t("statusLabel")}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("statusAll")}</SelectItem>
            <SelectItem value="active">{t("status.active")}</SelectItem>
            <SelectItem value="invited">{t("status.invited")}</SelectItem>
            <SelectItem value="suspended">{t("status.suspended")}</SelectItem>
          </SelectContent>
        </Select>
        <Select
          value={type}
          onValueChange={(value) => {
            setType(value as "all" | CustomerType);
            setPage(1);
          }}
        >
          <SelectTrigger className="h-10 w-full sm:w-40" aria-label={t("typeLabel")}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("typeAll")}</SelectItem>
            <SelectItem value="pf">{t("type.pf")}</SelectItem>
            <SelectItem value="pj">{t("type.pj")}</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="overflow-hidden rounded-2xl bg-card ring-1 ring-foreground/10">
        <div className="overflow-x-auto">
          <table aria-label={t("title")} className="w-full min-w-[760px] text-left text-sm">
            <thead className="text-xs tracking-wide text-muted-foreground uppercase">
              <tr className="border-b border-border">
                <th scope="col" className="px-5 py-3 font-medium">{t("colCustomer")}</th>
                <th scope="col" className="px-3 py-3 font-medium">{t("colDocument")}</th>
                <th scope="col" className="px-3 py-3 font-medium">{t("colType")}</th>
                <th scope="col" className="px-3 py-3 font-medium">{t("colCity")}</th>
                <th scope="col" className="px-3 py-3 font-medium">{t("colStatus")}</th>
                <th scope="col" className="px-5 py-3 font-medium">{t("colSince")}</th>
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={6}>
                    <EmptyState
                      icon="search"
                      title={t("emptyTitle")}
                      description={t("empty")}
                      action={t("clear")}
                      onAction={() => {
                        setQuery("");
                        setStatus("all");
                        setType("all");
                        setPage(1);
                      }}
                    />
                  </td>
                </tr>
              ) : (
                rows.map((customer) => (
                  <tr key={customer.id} className="border-b border-border/70 last:border-0">
                    <td className="px-5 py-3">
                      <span className="block font-medium">{customer.name}</span>
                      <span className="text-xs text-muted-foreground">{customer.email}</span>
                    </td>
                    <td className="px-3 py-3 tabular-nums">
                      {customer.type === "pf" ? maskCpf(customer.document) : maskCnpj(customer.document)}
                    </td>
                    <td className="px-3 py-3">{t(`type.${customer.type}`)}</td>
                    <td className="px-3 py-3">{customer.city}/{customer.state}</td>
                    <td className="px-3 py-3">
                      <StatusBadge tone={tones[customer.status]}>{t(`status.${customer.status}`)}</StatusBadge>
                    </td>
                    <td className="px-5 py-3">{formatDate(customer.createdAt, locale)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between px-5 py-3 text-sm text-muted-foreground">
          <p>{t("count", { count: filtered.length })}</p>
          <div className="flex items-center gap-2">
            <button type="button" className="rounded-md px-2 py-1 hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:opacity-40" disabled={current === 1} onClick={() => setPage(current - 1)}>
              {t("prev")}
            </button>
            <span>{current}/{pages}</span>
            <button type="button" className="rounded-md px-2 py-1 hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:opacity-40" disabled={current === pages} onClick={() => setPage(current + 1)}>
              {t("next")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
