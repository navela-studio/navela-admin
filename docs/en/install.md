# Install

Requirements: Node.js 20.9 or newer, and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000. The default language is pt-BR, with no prefix. Spanish is `/es/...` and English is `/en/...`.

Demo accounts, all with the initial password `navela-demo`:

- `ana.costa@demo.navela` (admin)
- `bruno.lima@demo.navela` (member)
- `camila.rocha@demo.navela` (billing)

Other commands:

```bash
npm run lint
npm run typecheck
npm test
npm run check:i18n
npm run check:tiers
npm run check:audit
npm run build
```

Set `AUTH_SECRET` to 32 or more characters before any real deploy. A production server refuses the demo fallback. On plain HTTP with `next start`, set `NAVELA_COOKIE_INSECURE=1` or the session cookie will not be stored. Leave that variable empty behind HTTPS.

Environment names are in `.env.example`. Do not commit real values.
