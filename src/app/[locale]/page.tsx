import { Suspense } from "react";
import { hasLocale } from "next-intl";
import { redirect } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export default function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return (
    <Suspense>
      <HomeRedirect params={params} />
    </Suspense>
  );
}

async function HomeRedirect({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  redirect({
    href: "/dashboard",
    locale: hasLocale(routing.locales, locale) ? locale : routing.defaultLocale,
  });
  return null;
}
