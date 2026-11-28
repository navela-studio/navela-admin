"use client";

import { ThemeProvider } from "next-themes";
import { PaletteSync } from "@/components/shell/palette-toggle";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <TooltipProvider>
        <PaletteSync />
        {children}
        <Toaster position="top-right" />
      </TooltipProvider>
    </ThemeProvider>
  );
}
