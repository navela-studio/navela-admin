"use client";

import { useEffect } from "react";
import { Palette } from "lucide-react";
import { useTranslations } from "next-intl";
import { usePalette, writePalette, type Palette as PaletteName } from "@/lib/palette";
import { kitTier } from "@/lib/tier";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function PaletteSync() {
  const palette = usePalette();
  useEffect(() => {
    document.documentElement.dataset.palette = palette === "neutral" ? "neutral" : "";
  }, [palette]);
  return null;
}

export function PaletteToggle() {
  const t = useTranslations("palette");
  const palette = usePalette();
  if (kitTier() !== "pro") return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button type="button" variant="ghost" size="icon" aria-label={t("label")}>
          <Palette />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {(["navela", "neutral"] as const).map((item) => (
          <DropdownMenuItem key={item} onSelect={() => writePalette(item as PaletteName)}>
            {t(item)}
            {palette === item ? <span className="ml-auto text-xs">✓</span> : null}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
