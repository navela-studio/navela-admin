"use client";

import { useEffect, useState } from "react";
import { Command } from "cmdk";
import { useTheme } from "next-themes";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { commandPaths } from "@/lib/nav";
import { writePalette } from "@/lib/palette";
import { routing, type Locale } from "@/i18n/routing";
import { kitTier } from "@/lib/tier";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const languageNames: Record<Locale, string> = {
  "pt-BR": "Português",
  es: "Español",
  en: "English",
};

export function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const t = useTranslations("command");
  const nav = useTranslations("nav");
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();
  const { setTheme } = useTheme();
  const tier = kitTier();

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        onOpenChange(!open);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onOpenChange, open]);

  function go(href: string) {
    onOpenChange(false);
    router.push(href);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="overflow-hidden p-0 sm:max-w-lg" showCloseButton={false}>
        <DialogHeader className="sr-only">
          <DialogTitle>{t("placeholder")}</DialogTitle>
          <DialogDescription>{t("placeholder")}</DialogDescription>
        </DialogHeader>
        <Command className="bg-popover text-popover-foreground">
          <Command.Input
            placeholder={t("placeholder")}
            className="h-12 w-full border-b border-border bg-transparent px-4 text-sm outline-none placeholder:text-muted-foreground"
          />
          <Command.List className="max-h-80 overflow-y-auto p-2">
            <Command.Empty className="px-3 py-8 text-center text-sm text-muted-foreground">
              {t("empty")}
            </Command.Empty>
            <Command.Group heading={t("navigation")} className="text-xs text-muted-foreground">
              {commandPaths
                .filter((item) => item.tier === "lite" || tier === "pro")
                .map((item) => (
                  <Command.Item
                    key={item.href}
                    value={nav(item.labelKey)}
                    onSelect={() => go(item.href)}
                    className="flex cursor-pointer items-center rounded-lg px-3 py-2 text-sm data-[selected=true]:bg-accent"
                  >
                    {nav(item.labelKey)}
                  </Command.Item>
                ))}
            </Command.Group>
            <Command.Group heading={t("theme")} className="text-xs text-muted-foreground">
              {(["light", "dark", "system"] as const).map((theme) => (
                <Command.Item
                  key={theme}
                  value={t(theme)}
                  onSelect={() => {
                    setTheme(theme);
                    onOpenChange(false);
                  }}
                  className="flex cursor-pointer items-center rounded-lg px-3 py-2 text-sm data-[selected=true]:bg-accent"
                >
                  {t(theme)}
                </Command.Item>
              ))}
            </Command.Group>
            {tier === "pro" ? (
              <Command.Group heading={t("palette")} className="text-xs text-muted-foreground">
                {(["navela", "neutral"] as const).map((palette) => (
                  <Command.Item
                    key={palette}
                    value={t(palette)}
                    onSelect={() => {
                      writePalette(palette);
                      onOpenChange(false);
                    }}
                    className="flex cursor-pointer items-center rounded-lg px-3 py-2 text-sm data-[selected=true]:bg-accent"
                  >
                    {t(palette)}
                  </Command.Item>
                ))}
              </Command.Group>
            ) : null}
            <Command.Group heading={t("language")} className="text-xs text-muted-foreground">
              {routing.locales.map((item) => (
                <Command.Item
                  key={item}
                  value={languageNames[item]}
                  onSelect={() => {
                    onOpenChange(false);
                    router.replace(pathname, { locale: item });
                  }}
                  className="flex cursor-pointer items-center rounded-lg px-3 py-2 text-sm data-[selected=true]:bg-accent"
                >
                  {languageNames[item]}
                  {item === locale ? <span className="ml-auto text-xs text-muted-foreground">✓</span> : null}
                </Command.Item>
              ))}
            </Command.Group>
          </Command.List>
        </Command>
      </DialogContent>
    </Dialog>
  );
}

export function useCommandPalette() {
  const [open, setOpen] = useState(false);
  return { open, setOpen };
}
