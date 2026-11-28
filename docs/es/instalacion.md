# Instalación

Requisito: Node.js 20.9 o más nuevo, y npm.

```bash
npm install
npm run dev
```

Abre http://localhost:3000. El idioma por defecto es pt-BR, sin prefijo. El español es `/es/...` y el inglés es `/en/...`.

Cuentas de demostración, todas con la contraseña inicial `navela-demo`:

- `ana.costa@demo.navela` (admin)
- `bruno.lima@demo.navela` (miembro)
- `camila.rocha@demo.navela` (cobro)

Otros comandos:

```bash
npm run lint
npm run typecheck
npm test
npm run check:i18n
npm run check:tiers
npm run check:audit
npm run build
```

Define `AUTH_SECRET` con 32 caracteres o más antes de cualquier deploy real. El servidor de producción rechaza el fallback de demostración. En HTTP simple con `next start`, usa `NAVELA_COOKIE_INSECURE=1`; si no, la cookie de sesión no se guarda. En HTTPS, deja esa variable vacía.

Los nombres de las variables están en `.env.example`. No guardes valores reales.
