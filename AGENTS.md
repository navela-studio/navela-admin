This is Navela Admin Lite, the MIT extract. Pro is not in this repository.

Read `README.md`, `docs/README.md`, `llms.txt`, `CODEX.md`, and `.cursor/rules`.

- Next.js 16 App Router with Cache Components. Use `src/proxy.ts`, not `middleware.ts`.
- Keep UI strings in `messages/pt-BR.json`, `messages/es.json`, and `messages/en.json`.
- Auth goes through `AuthAdapter` in `src/lib/auth/store.ts`. Do not add a second auth implementation in a page.
- Do not add Pro paths (`src/pro`, `src/components/pro`, a `(pro)` route group, or `src/app/api/webhooks`) to this tree.
- Do not commit `.env` or API keys.
- Do not treat LGPD copy as legal advice. This tree does not include the LGPD screens.
- Keep the warm paper, ink, and terracotta theme.
