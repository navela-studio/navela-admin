# Theming

Two palettes, each with light, dark, and system.

**Navela** is the default: warm paper, ink sidebar, terracotta accent. **Neutral** is the cooler international palette. The palette control is shown only when `NEXT_PUBLIC_NAVELA_TIER` is not `lite`. The choice is stored in `localStorage` under `navela-palette` (`navela` or `neutral`) and applied as `data-palette="neutral"` on `<html>`. Light and dark use `next-themes` with the `class` strategy.

Tokens live in `src/app/globals.css` as `oklch` variables. The neutral overrides are under `:root[data-palette="neutral"]` and `.dark[data-palette="neutral"]`.

Fonts are Outfit for UI and Fraunces for headings, loaded with `next/font`. Icons are Lucide.

Do not replace this palette with the default neutral shadcn theme or with another product's colors. Add a token in `globals.css` instead of hard-coding a color in a component.
