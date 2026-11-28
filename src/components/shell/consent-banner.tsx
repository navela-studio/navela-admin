"use client";

import { useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { CONSENT_KEY, writeConsent } from "@/lib/consent";
import { kitTier } from "@/lib/tier";
import { Button } from "@/components/ui/button";

function subscribeConsent(onStoreChange: () => void) {
  window.addEventListener("navela-consent", onStoreChange);
  return () => window.removeEventListener("navela-consent", onStoreChange);
}

function readConsentSnapshot() {
  return window.localStorage.getItem(CONSENT_KEY);
}

export function ConsentBanner() {
  const t = useTranslations("consent");
  const stored = useSyncExternalStore(subscribeConsent, readConsentSnapshot, () => "pending");
  if (stored !== null) return null;

  function choose(analytics: boolean, marketing: boolean) {
    writeConsent({ analytics, marketing });
    window.dispatchEvent(new Event("navela-consent"));
  }

  return (
    <aside aria-labelledby="consent-title" className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-3xl rounded-2xl border border-border bg-card p-4 shadow-lg sm:inset-x-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="grid gap-1">
          <p id="consent-title" className="text-sm font-medium">{t("title")}</p>
          <p className="text-sm leading-6 text-muted-foreground">
            {t("body")}{" "}
            {kitTier() === "pro" ? (
              <Link href="/lgpd" className="text-primary underline-offset-4 hover:underline">
                {t("customize")}
              </Link>
            ) : null}
          </p>
        </div>
        <div className="flex gap-2">
          <Button type="button" variant="outline" onClick={() => choose(false, false)}>
            {t("reject")}
          </Button>
          <Button type="button" onClick={() => choose(true, true)}>
            {t("accept")}
          </Button>
        </div>
      </div>
    </aside>
  );
}
