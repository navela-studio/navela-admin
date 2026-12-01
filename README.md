# Navela Admin

Admin kit for people building SaaS and internal systems, by [Navela Studio](https://www.navela.studio). Portuguese is the default. Spanish and English are included, along with CPF, CNPJ, CEP, phone, and BRL.

This repository is licensed under the MIT terms in `LICENSE`. The Navela trademark is not part of that grant.

Pro (analytics, CRM, store, finance, kanban, roles, invoices, onboarding, audit, maintenance, the neutral palette, LGPD screens, Pix and boleto UI, the NF-e mock, and payment providers) is a separate commercial product. It is not in this tree.

## Run

Requirements: Node.js 20.9 or newer, and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Sign in with `ana.costa@demo.navela` / `navela-demo`. pt-BR has no URL prefix. Spanish is `/es/...`. English is `/en/...`.

```bash
npm run lint
npm run typecheck
npm test
npm run check:i18n
npm run check:tiers
npm run check:audit
npm run build
```

Set `AUTH_SECRET` to 32 or more characters before any real deploy. A production server refuses to start on the demo fallback: `next start` exits on boot with an error (`src/instrumentation.ts`). On plain HTTP with `next start`, set `NAVELA_COOKIE_INSECURE=1` or the session cookie will not be stored. Leave that variable empty behind HTTPS.

Guides: [docs/README.md](docs/README.md). Short map for agents: [llms.txt](llms.txt).
