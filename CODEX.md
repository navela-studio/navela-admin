# Navela Admin Lite

This tree is the MIT extract. Payment providers, Pro screens, and the commercial license are not here.

## Add a page

1. Add the route under `src/app/[locale]/(app)/(lite)` or `src/app/[locale]/(auth)`.
2. Add a `NavItem` in `src/lib/nav.ts` with `tier: "lite"`, and add the path to `APP_PATHS` in `src/lib/auth/constants.ts` when it should require a session.
3. Add the same copy keys to `messages/pt-BR.json`, `messages/es.json`, and `messages/en.json`.
4. Use `PageHeader` and the components in `src/components/ui`. Do not hard-code interface strings.

Skills: `.cursor/skills/navela-screen` and `.cursor/skills/navela-i18n`.

## Checks

`npm run lint`, `npm run typecheck`, `npm test`, `npm run check:i18n`, `npm run check:tiers`, `npm run check:audit`, and `npm run build` should pass.
