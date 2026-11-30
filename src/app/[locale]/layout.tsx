import { Suspense } from "react";
import { hasLocale } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { DocumentTitle } from "@/components/document-title";
import { Providers } from "@/components/providers";
import { SetLang } from "@/components/set-lang";
import { routing } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="grid min-h-svh place-items-center bg-background font-heading text-2xl text-foreground">
          Navela
        </div>
      }
    >
      <LocaleFrame params={params}>{children}</LocaleFrame>
    </Suspense>
  );
}

async function LocaleFrame({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <script
        dangerouslySetInnerHTML={{
          __html: `document.documentElement.lang=${JSON.stringify(locale)};`,
        }}
      />
      <SetLang locale={locale} />
      <DocumentTitle />
      <Providers>{children}</Providers>
    </NextIntlClientProvider>
  );
}
