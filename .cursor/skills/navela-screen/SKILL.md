---
name: navela-screen
description: Add a Navela Admin screen in the kit's shell, tier, and visual system. Use when creating a page, route, dashboard, or empty state in this repo.
---

# Add a Navela Admin screen

1. Put a Lite route in `src/app/[locale]/(app)/(lite)` and a Pro route in `src/app/[locale]/(app)/(pro)`.
2. Add a `NavItem` in `src/lib/nav.ts` with `tier: "lite"` or `"pro"`, and add the path to `APP_PATHS` in `src/lib/auth/constants.ts` if it should require a session.
3. Add the same copy keys to `messages/pt-BR.json`, `messages/es.json`, and `messages/en.json`. Run `npm run check:i18n`.
4. Use `PageHeader`, shadcn components from `src/components/ui`, `StatusBadge`, and `EmptyState` when a list can be empty. Do not hard-code interface strings.
5. Copy `/blank` when the screen is new. Mark demo numbers and names with the `demo.banner` string if the data is fictional.
6. Pro modules go in `src/pro` or `src/components/pro`. A Lite file must not import those paths. Run `npm run check:tiers`.
7. Keep the Navela or Neutral tokens in `src/app/globals.css`. Do not invent a third palette or copy another admin kit.

Read `docs/en/lite-vs-pro.md` and `docs/en/theming.md` before changing layout.
