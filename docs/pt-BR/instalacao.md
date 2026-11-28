# Instalação

Requisito: Node.js 20.9 ou mais novo, e npm.

```bash
npm install
npm run dev
```

Abra http://localhost:3000. O idioma padrão é pt-BR, sem prefixo. Espanhol é `/es/...` e inglês é `/en/...`.

Contas de demonstração, todas com a senha inicial `navela-demo`:

- `ana.costa@demo.navela` (admin)
- `bruno.lima@demo.navela` (membro)
- `camila.rocha@demo.navela` (cobrança)

Outros comandos:

```bash
npm run lint
npm run typecheck
npm test
npm run check:i18n
npm run check:tiers
npm run check:audit
npm run build
```

Defina `AUTH_SECRET` com 32 caracteres ou mais antes de qualquer deploy real. O servidor de produção recusa o fallback de demonstração. Em HTTP puro com `next start`, use `NAVELA_COOKIE_INSECURE=1`, senão o cookie de sessão não é gravado. Em HTTPS, deixe essa variável vazia.

Os nomes das variáveis estão em `.env.example`. Não grave valores reais.
