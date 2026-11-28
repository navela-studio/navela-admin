"use client";

import { useLocale, useTranslations } from "next-intl";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import { useSessionUser } from "@/components/shell/app-shell";
import { formatDateTime, formatMoney, formatPercent, monthLabel } from "@/lib/format";
import { maskCnpj, maskCpf } from "@/lib/br/documents";
import { customers } from "@/lib/seed/customers";
import { activity, kpis, revenueCents } from "@/lib/seed/dashboard";

export default function DashboardPage() {
  const t = useTranslations("dashboard");
  const locale = useLocale();
  const user = useSessionUser();
  const recent = customers.slice(0, 5);

  return (
    <div className="grid gap-6">
      <PageHeader
        title={t("hello", { name: user.name.split(" ")[0] ?? user.name })}
        description={t("description")}
      />
      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi label={t("mrr")} value={formatMoney(kpis.mrrCents, locale)} detail={t("delta", { value: formatPercent(kpis.mrrDelta, locale) })} />
        <Kpi label={t("customers")} value={String(kpis.customers)} detail={t("newCustomers", { count: kpis.newCustomers })} />
        <Kpi label={t("pendingPix")} value={String(kpis.pendingPix)} detail={t("pendingHint")} />
        <Kpi label={t("churn")} value={formatPercent(kpis.churn, locale)} detail={t("churnHint")} />
      </section>
      <section className="grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)]">
        <article className="rounded-2xl bg-card p-5 ring-1 ring-foreground/10">
          <div className="mb-4 flex items-baseline justify-between gap-3">
            <h2 id="revenue-heading" className="font-heading text-xl">{t("revenue")}</h2>
            <p className="text-xs text-muted-foreground">{t("range")}</p>
          </div>
          <RevenueChart values={revenueCents} labels={revenueCents.map((_, index) => monthLabel(index, locale))} />
        </article>
        <article className="rounded-2xl bg-card p-5 ring-1 ring-foreground/10">
          <h2 className="font-heading text-xl">{t("activity")}</h2>
          <ol className="mt-4 grid gap-4">
            {activity.map((item) => (
              <li key={item.id} className="grid gap-0.5 border-l-2 border-primary/40 pl-3">
                <p className="text-sm">
                  {t(`kinds.${item.kind}`, {
                    name: item.name,
                    amount: "amountCents" in item && item.amountCents ? formatMoney(item.amountCents, locale) : "",
                  })}
                </p>
                <p className="text-xs text-muted-foreground">{formatDateTime(item.at, locale)}</p>
              </li>
            ))}
          </ol>
        </article>
      </section>
      <article className="overflow-hidden rounded-2xl bg-card ring-1 ring-foreground/10">
        <div className="flex items-center justify-between px-5 py-4">
          <h2 id="recent-customers" className="font-heading text-xl">{t("recent")}</h2>
        </div>
        <div className="overflow-x-auto">
          <table aria-labelledby="recent-customers" className="w-full min-w-[640px] text-left text-sm">
            <thead className="text-xs tracking-wide text-muted-foreground uppercase">
              <tr className="border-y border-border">
                <th scope="col" className="px-5 py-2 font-medium">{t("colCustomer")}</th>
                <th scope="col" className="px-3 py-2 font-medium">{t("colDocument")}</th>
                <th scope="col" className="px-3 py-2 font-medium">{t("colCity")}</th>
                <th scope="col" className="px-5 py-2 font-medium">{t("colStatus")}</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((customer) => (
                <tr key={customer.id} className="border-b border-border/70 last:border-0">
                  <td className="px-5 py-3">
                    <span className="block font-medium">{customer.name}</span>
                    <span className="text-xs text-muted-foreground">{customer.email}</span>
                  </td>
                  <td className="px-3 py-3 tabular-nums">
                    {customer.type === "pf" ? maskCpf(customer.document) : maskCnpj(customer.document)}
                  </td>
                  <td className="px-3 py-3">{customer.city}/{customer.state}</td>
                  <td className="px-5 py-3">
                    <StatusBadge tone={customer.status === "active" ? "positive" : customer.status === "invited" ? "warning" : "neutral"}>
                      {t(`status.${customer.status}`)}
                    </StatusBadge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>
    </div>
  );
}

function Kpi({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <article className="rounded-2xl bg-card p-4 ring-1 ring-foreground/10">
      <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{label}</p>
      <p className="mt-2 font-heading text-3xl tracking-tight">{value}</p>
      <p className="mt-1 text-xs text-primary">{detail}</p>
    </article>
  );
}

function RevenueChart({ values, labels }: { values: number[]; labels: string[] }) {
  const width = 640;
  const height = 220;
  const pad = 18;
  const max = Math.max(...values);
  const min = Math.min(...values) * 0.82;
  const coords = values.map((value, index) => {
    const x = pad + (index * (width - pad * 2)) / (values.length - 1);
    const y = pad + (1 - (value - min) / (max - min)) * (height - pad * 2);
    return [x, y] as const;
  });
  const line = coords.map(([x, y], index) => `${index === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const last = coords[coords.length - 1] ?? [pad, height];
  const first = coords[0] ?? [pad, height];
  const area = `${line} L${last[0].toFixed(1)},${height - pad} L${first[0].toFixed(1)},${height - pad} Z`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-labelledby="revenue-heading" className="h-56 w-full">
      <defs>
        <linearGradient id="revenue-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--chart-1)" stopOpacity="0.35" />
          <stop offset="100%" stopColor="var(--chart-1)" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3].map((row) => (
        <line
          key={row}
          x1={pad}
          x2={width - pad}
          y1={pad + ((height - pad * 2) * row) / 3}
          y2={pad + ((height - pad * 2) * row) / 3}
          stroke="currentColor"
          className="text-border"
          strokeWidth="1"
        />
      ))}
      <path d={area} fill="url(#revenue-fill)" />
      <path d={line} fill="none" stroke="var(--chart-1)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      {labels.map((label, index) => (
        <text
          key={label}
          x={coords[index]?.[0] ?? 0}
          y={height - 2}
          textAnchor="middle"
          className="fill-muted-foreground text-[10px]"
        >
          {label}
        </text>
      ))}
    </svg>
  );
}
