# Changelog

As datas seguem o que entrou no `main`. Nenhuma versão foi publicada num registro ou numa loja.

## 0.6.0 — 2026-11-28

- Revisão de acessibilidade: foco, nomes de navegação e tabelas, contraste da sidebar, idioma do documento e título da aba.
- Cabeçalhos de segurança em todas as rotas. `next start` em produção exige `AUTH_SECRET` com 32 caracteres ou mais.
- ViaCEP com prazo de 4 segundos e reutilização de um dia.
- `npm run check:audit`.
- `dist-lite/` pronto para um repositório público próprio: README, licença MIT, sem a Pro e sem o rascunho de venda. O repositório não foi criado.
- Plano de entrega e checkout da Pro em `docs/release/pro-checkout.md`. Nada foi colocado à venda.

## 0.5.0 — 2026-11-28

- Guias em pt-BR, es e en: instalação, Lite e Pro, temas, i18n, AuthAdapter e provedores.
- `llms.txt`.
- Skills em `.cursor/skills` para tela, tradução e provedor de pagamento.
- `LICENSE` com MIT no recorte Lite, e `COMMERCIAL-LICENSE.md` como rascunho da Pro (Solo, Studio, Business).
- Rascunho de vitrine em `docs/store/listing.md`. A venda não está aberta.

## 0.4.0 — 2026-11-28

- Stripe em modo de teste na interface `PaymentProvider`. `sk_live_` e `rk_live_` são recusadas.
- `POST /api/webhooks/stripe` confere `Stripe-Signature`. Sem `STRIPE_WEBHOOK_SECRET`, a rota responde 503.
- Estados `paid`, `pending`, `expired` e `refunded`. Cartão em BRL e USD. Pix e boleto só em BRL.
- Asaas e Mercado Pago continuam stubs. Testes usam fixtures, sem cobrança real.

## 0.3.0 — 2026-11-28

- Telas Pro: analytics, CRM, loja, financeiro BR, kanban, papéis, faturas, onboarding, auditoria e manutenção.
- Paleta neutra, além da Navela. Dados dessas telas marcados como demonstração.

## 0.2.0 — 2026-11-28

- Página em branco e catálogo de estados vazios, nos três idiomas.
- `npm run build:lite` gera `dist-lite/` sem a Pro e compila essa pasta.

## 0.1.0 — 2026-11-28

- Shell, sessão com iron-session, pt-BR / es / en, campos brasileiros e as páginas Lite de base.
- Interface comum de pagamento, ainda só com stubs nesse marco.
