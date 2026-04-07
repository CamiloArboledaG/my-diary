# Diario de un Viajero

Diario personal construido con Astro y Tailwind CSS.

## Estilo: Forest & Ink

Paleta de colores inspirada en naturaleza, cuero y tinta:

| Nombre | Hex | Uso |
|--------|-----|-----|
| Verde bosque | `#2d3b2a` | Títulos, hover |
| Cuero | `#6b4c3b` | Links, navegación |
| Tan / dorado | `#a08060` | Ornamentos, separadores |
| Crema | `#f0ead8` | Fondo general |
| Papel | `#f5f0e4` | Fondo de tarjetas y entradas |
| Tinta | `#1a1a1a` | Texto principal |

Tipografías:
- **Great Vibes** — título principal
- **Dancing Script** — subtítulos y elementos cursivos
- **Cormorant Garamond** — cuerpo de texto

## Estructura

```
src/
├── content/
│   └── entries/        ← aquí van las entradas del diario (.md)
├── components/
│   └── EntryCard.astro
├── layouts/
│   └── Layout.astro
├── pages/
│   ├── index.astro
│   └── entradas/
│       ├── index.astro
│       └── [slug].astro
└── styles/global.css
```

## Cómo agregar una entrada

Crea un archivo `.md` en `src/content/entries/`:

```markdown
---
title: "El título de tu entrada"
date: "2026-04-07"
mood: "🌿"
excerpt: "Un párrafo corto que aparece en la lista..."
---

Aquí va el contenido completo...
```

El campo `mood` es opcional. Algunos íconos que van con el estilo: `🌿` `🍂` `🪵` `🌲` `🦌` `☕` `📖` `🌧️`

## Comandos

| Comando | Acción |
|---------|--------|
| `npm run dev` | Servidor local en `localhost:4321` |
| `npm run build` | Build de producción en `./dist/` |
| `npm run preview` | Preview del build |
