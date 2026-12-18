# CV interactivo v2 — Facu Merkin

Vite + React + TypeScript + Tailwind CSS v4 + Framer Motion + Lucide.

```bash
npm install      # solo la primera vez
npm run dev      # servidor local con recarga en vivo
npm run build    # chequeo de tipos + build de producción en dist/
npm run preview  # sirve el build de dist/
```

## Dónde editar

| Qué | Archivo |
|---|---|
| Datos del CV (perfil, experiencia, proyectos, stack, educación, contacto) | `src/data/cv.ts` |
| Archivos del explorador (nombre, ícono, color) | `src/data/files.ts` |
| Comandos de la terminal | `src/components/terminal/commands.tsx` |
| Colores y fuentes (design tokens) | `src/index.css` (`@theme`) |

## Estructura

```
src/
├── App.tsx                      layout general
├── context/                     estado del IDE (pestañas, terminal, paleta) y toasts
├── hooks/                       useTypewriter, useMediaQuery
├── data/                        contenido del CV
└── components/
    ├── layout/                  TitleBar, ActivityBar, Sidebar, Tabs, Editor, StatusBar
    ├── sections/                README, experiencia, proyectos, stack, educación, contacto
    ├── terminal/                Terminal + registro de comandos
    ├── ui/                      primitivas (Tag, Badge, Button, líneas numeradas)
    ├── CommandPalette.tsx       Ctrl+K / Cmd+K
    └── PrintCV.tsx              versión limpia para "Export CV" (Guardar como PDF)
```

## Atajos

- `Ctrl/Cmd + K` (o `P`) — Command Palette
- ``Ctrl + ` `` (o `Ctrl + J`) — mostrar/ocultar terminal
- `Ctrl + B` — mostrar/ocultar explorador
- En la terminal: `Tab` autocompleta, `↑ ↓` historial, `Ctrl + L` limpia
