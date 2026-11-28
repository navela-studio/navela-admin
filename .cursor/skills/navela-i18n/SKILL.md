---
name: navela-i18n
description: Add or edit Navela Admin translations in pt-BR, es, and en. Use when changing interface copy, locale routing, or currency and date formatting.
---

# Translate Navela Admin

Locales are `pt-BR` (default, unprefixed), `es`, and `en`. Files: `messages/pt-BR.json`, `messages/es.json`, `messages/en.json`.

- Add a key to all three files in the same change. `npm run check:i18n` fails if the trees differ.
- Use `useTranslations` in client components. Pass ICU placeholders such as `{name}` and `{count}`.
- Switch locale with `useRouter().replace(pathname, { locale })` from `@/i18n/navigation`.
- Format money with `formatMoney` and dates with `formatDate` or `formatDateTime` from `src/lib/format.ts`. Display time zone is `America/Sao_Paulo`. Do not convert currencies.
- Do not add a fourth locale.

Read `docs/en/i18n.md`. The same guide exists in `docs/pt-BR/i18n.md` and `docs/es/i18n.md`.
