# AuthAdapter

A sessão usa [iron-session](https://github.com/vvo/iron-session): cookie httpOnly lacrado, sem banco obrigatório. O nome do cookie é `navela_session`. A senha é `AUTH_SECRET` quando tem 32 caracteres ou mais. Senão vale o fallback de desenvolvimento em `src/lib/auth/secret.ts`, e um servidor de produção recusa subir com ele.

As telas não leem o armazenamento direto. Elas chamam o `AuthAdapter` em `src/lib/auth/store.ts`:

- `findById`
- `verifyCredentials`
- `register`
- `updateProfile`
- `changePassword`
- `requestPasswordReset`
- `resetPassword`

O adaptador de demonstração faz hash com `scrypt` do Node e grava os usuários em `.data/auth-store.json` (fora do git), caindo para a memória se não puder escrever. A redefinição não envia e-mail. No demo, o link aparece na tela.

`requireUser` em `src/lib/auth/current-user.ts` manda para `/login` quando não há sessão. `src/proxy.ts` faz o redirect otimista.

Para trocar o armazenamento, implemente os mesmos métodos e devolva esse módulo em `getAuthAdapter()`. As telas ficam no adaptador, não num SDK de fornecedor.
