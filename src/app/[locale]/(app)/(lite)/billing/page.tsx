"use client";

import { useLocale, useTranslations } from "next-intl";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import { formatDate, formatMoney } from "@/lib/format";

const invoices = [
  { id: "FAT-1042", at: "2026-11-01T12:00:00.000Z", cents: 149000, status: "paid" as const },
  { id: "FAT-1031", at: "2026-10-01T12:00:00.000Z", cents: 149000, status: "paid" as const },
  { id: "FAT-1020", at: "2026-09-01T12:00:00.000Z", cents: 99000, status: "paid" as const },
];

export default function BillingPage() {
  const t = useTranslations("billing");
  const locale = useLocale();

  return (
    <div className="grid gap-6">
      <PageHeader title={t("title")} description={t("description")} />
      <div className="rounded-2xl border border-dashed border-primary/40 bg-primary/5 px-5 py-4 text-sm leading-6">
        {t("staticNote")}
      </div>
      <section className="grid gap-4 lg:grid-cols-2">
        <article className="rounded-2xl bg-card p-5 ring-1 ring-foreground/10">
          <p className="text-xs tracking-[0.16em] text-primary uppercase">{t("current")}</p>
          <h2 className="mt-2 font-heading text-3xl">{t("plan")}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{formatMoney(149000, locale)} · {t("cycle")}</p>
          <p className="mt-4 text-sm leading-6">{t("seats")}</p>
        </article>
        <article className="rounded-2xl bg-card p-5 ring-1 ring-foreground/10">
          <h2 className="font-heading text-xl">{t("method")}</h2>
          <p className="mt-3 text-sm">Visa •••• 4242</p>
          <p className="text-xs text-muted-foreground">{t("methodNote")}</p>
        </article>
      </section>
      <article className="overflow-hidden rounded-2xl bg-card ring-1 ring-foreground/10">
        <h2 id="billing-invoices" className="px-5 py-4 font-heading text-xl">{t("invoices")}</h2>
        <table aria-labelledby="billing-invoices" className="w-full text-left text-sm">
          <thead className="text-xs tracking-wide text-muted-foreground uppercase">
            <tr className="border-t border-border">
              <th scope="col" className="px-5 py-3 font-medium">{t("colNumber")}</th>
              <th scope="col" className="px-3 py-3 font-medium">{t("colDate")}</th>
              <th scope="col" className="px-3 py-3 font-medium">{t("colAmount")}</th>
              <th scope="col" className="px-5 py-3 font-medium">{t("colStatus")}</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((invoice) => (
              <tr key={invoice.id} className="border-t border-border">
                <td className="px-5 py-3 font-medium">{invoice.id}</td>
                <td className="px-3 py-3 text-muted-foreground">{formatDate(invoice.at, locale)}</td>
                <td className="px-3 py-3">{formatMoney(invoice.cents, locale)}</td>
                <td className="px-5 py-3">
                  <StatusBadge tone="positive">{t("paid")}</StatusBadge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </article>
    </div>
  );
}
