# Temas

Duas paletas, cada uma com claro, escuro e sistema.

**Navela** é o padrão: papel quente, sidebar em tinta, acento terracota. **Neutra** é a paleta internacional, mais fria. O controle da paleta só aparece quando `NEXT_PUBLIC_NAVELA_TIER` não é `lite`. A escolha fica em `localStorage`, na chave `navela-palette` (`navela` ou `neutral`), e vira `data-palette="neutral"` no `<html>`. Claro e escuro usam `next-themes` com a estratégia `class`.

Os tokens estão em `src/app/globals.css`, em `oklch`. A neutra está em `:root[data-palette="neutral"]` e `.dark[data-palette="neutral"]`.

As fontes são Outfit na interface e Fraunces nos títulos, via `next/font`. Os ícones são Lucide.

Não troque esta paleta pelo cinza padrão do shadcn nem pelas cores de outro produto. Acrescente um token em `globals.css` em vez de cravar uma cor no componente.
