# Temas

Dos paletas, cada una con claro, oscuro y sistema.

**Navela** es la predeterminada: papel cálido, barra lateral en tinta, acento terracota. **Neutra** es la paleta internacional, más fría. El control de paleta solo aparece cuando `NEXT_PUBLIC_NAVELA_TIER` no es `lite`. La elección queda en `localStorage`, clave `navela-palette` (`navela` o `neutral`), y se aplica como `data-palette="neutral"` en `<html>`. Claro y oscuro usan `next-themes` con la estrategia `class`.

Los tokens están en `src/app/globals.css`, en `oklch`. La neutra está en `:root[data-palette="neutral"]` y `.dark[data-palette="neutral"]`.

Las fuentes son Outfit en la interfaz y Fraunces en los títulos, con `next/font`. Los iconos son Lucide.

No cambies esta paleta por el gris por defecto de shadcn ni por los colores de otro producto. Añade un token en `globals.css` en lugar de fijar un color en el componente.
