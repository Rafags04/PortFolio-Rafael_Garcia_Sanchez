# DESIGN.md — Apple macOS Design System para RafaOS

Especificación de diseño basada en `VoltAgent/awesome-design-md` (`design-md/apple/DESIGN.md`), adaptada al formato interactivo de escritorio macOS (**RafaOS**).

---

## 1. Colores y Tokens Semánticos

### Acento e Interacción (Acento Azul Único)
- **`--mac-blue-solid` (Action Blue `#0066cc`):** Color interactivo sólido para botones primarios (`btn-primary`).
- **`--mac-blue-focus` (Focus Blue `#0071e3`):** Anillo de foco accesible (`outline: 2px solid`) y hover de botones primarios.
- **`--mac-blue`:** `#0066cc` en Modo Claro y `#2997ff` (*Sky Link Blue*) en Modo Oscuro para enlaces, etiquetas técnicas y acentos de lectura.

### Superficies y Texto
| Token | Modo Oscuro (Apple Graphite) | Modo Claro (Apple Parchment / Pure White) | Uso |
|---|---|---|---|
| `--menubar-bg` | `rgba(0, 0, 0, 0.56)` (`#000000`) | `rgba(245, 245, 247, 0.78)` (`#f5f5f7`) | Barra de menú superior macOS (`backdrop-filter: blur(20px) saturate(180%)`) |
| `--win-bg` | `rgba(37, 37, 39, 0.84)` (`#252527`) | `rgba(245, 245, 247, 0.88)` (`#f5f5f7`) | Ventanas flotantes en reposo |
| `--win-bg-focused` | `rgba(39, 39, 41, 0.92)` (`#272729`) | `rgba(255, 255, 255, 0.95)` (`#ffffff`) | Ventana activa, menús desplegables, Spotlight y modales |
| `--titlebar-bg` | `rgba(42, 42, 44, 0.84)` (`#2a2a2c`) | `rgba(245, 245, 247, 0.86)` (`#f5f5f7`) | Cabecera de ventana macOS con semáforos |
| `--inset-group` | `rgba(255, 255, 255, 0.06)` | `#fafafc` (*Pearl Surface*) | Tarjetas interiores, listas agrupadas y botones secundarios |
| `--inset-border` / `--titlebar-border` | `rgba(255, 255, 255, 0.12)` | `#e0e0e0` (*Hairline*) | Separadores finos de `1px` |
| `--text` | `#ffffff` (*Body On Dark*) | `#1d1d1f` (*Near-Black Ink*) | Titulares y texto principal |
| `--text-secondary` | `#cccccc` (*Body Muted*) | `#333333` (*Ink Muted 80*) | Párrafos y descripciones |
| `--text-muted` | `#98989d` | `#7a7a7a` (*Ink Muted 48*) | Etiquetas de sección y metadatos |

---

## 2. Tipografía

- **Display:** `-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', 'Helvetica Neue', Helvetica, Arial, sans-serif` (peso `600`, tracking negativo `-0.022em`).
- **Texto y UI:** `-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Inter', 'Helvetica Neue', Helvetica, Arial, sans-serif` (`line-height: 1.47`, tracking negativo `-0.02em` en cuerpo, `font-feature-settings: 'kern' 1, 'ss03' 1`).
- **Escalera estricta de pesos:** `300 / 400 / 600 / 700` (el peso `500` se omite deliberadamente siguiendo la guía de Apple).

---

## 3. Formas, Elevación y Micro-interacciones

- **Radios:** `8px` (`sm` en chips/tags), `11px` (`md` en cajas agrupadas y capturas de proyectos), `14px` (ventanas macOS), `18px` (`lg` en widget Sonoma, Dock y Spotlight) y `9999px` (`pill` en todos los `.btn`).
- **Elevación limpia:** Cero degradados decorativos en botones, marcos de avatar o barras de nivel; la única sombra de producto (`--product-shadow: 3px 5px 30px rgba(0, 0, 0, 0.22)`) se reserva a las capturas de proyectos (`.project-media-frame`).
- **Micro-interacción estándar:** `transform: scale(0.95)` en estado `:active` para botones, pestañas segmentadas y elementos de barra de menú.

---

## 4. Do's & Don'ts

- **Sí:** Usar exclusivamente el acento azul Apple (`#0066cc` en claro / `#2997ff` en oscuro) para acciones y enlaces, mantener botones cápsula (`9999px`) y usar superficies lisas con contraste alto (`#1d1d1f` sobre `#ffffff`/`#f5f5f7` y `#ffffff` sobre `#272729`/`#252527`).
- **No:** Introducir segundos colores de acento en cromado de interfaz, usar peso tipográfico `500`, añadir degradados decorativos en avatares o barras de progreso ni aplicar sombras pesadas sobre texto o botones.
