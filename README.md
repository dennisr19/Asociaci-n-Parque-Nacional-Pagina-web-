# Asociación Parque Nacional Manuel Antonio

Base técnica de Manuel Antonio Official Tour Guides. El diseño y la planificación
funcional del sitio están pendientes. La portada actual es provisional y lleva `noindex`.

## Desarrollo

Requiere Node.js 22.12+; CI utiliza Node.js 24.

```sh
npm ci
npm run dev
```

Astro sirve el proyecto en `http://localhost:4321`. `npm run build` genera `dist/`
y `npm run preview` permite revisar ese resultado.

## Stack

Astro 7 con salida estática, React 19 para shadcn/ui (Base UI), Tailwind CSS 4,
Zod 4 y TypeScript estricto. Las versiones exactas están fijadas en `package-lock.json`.
Integración según la [guía oficial de shadcn para Astro](https://ui.shadcn.com/docs/installation/astro).

El CLI de shadcn se ejecuta bajo demanda con `npx`; no es dependencia del sitio.
La base no usa sus utilidades avanzadas de animación ni `shadcn/tailwind.css`.

Los componentes React se renderizan sin JavaScript de cliente por defecto.
Añadir una directiva `client:*` solo cuando exista interacción que la requiera.

## Configuración

- `src/config/site.ts`: identidad y selección tipográfica, validadas con Zod.
- `src/config/design.ts`: escala de texto, espacios de secciones y padding de tarjetas.
- `src/styles/global.css`: imports de Tailwind/shadcn y tokens, sin clases propias.
- `src/components/layout/Container.astro`: contenedor único `max-w-7xl`, padding 24/32 px.
- `src/components/layout/Section.astro`: secciones estándar 64/96 px, trust 48/80 px,
  compactas para CTA/footer 48/64 px.
- `src/layouts/BaseLayout.astro`: documento, metadatos y fuentes locales.
- `src/components/ui/button.tsx`: componente instalado con el CLI oficial de shadcn.

Tipografías: `moderna` usa Sora/Inter, `editorial` usa DM Serif Display/Inter y
`limpia` usa Manrope/Inter. Cambiar `typography` en `site.ts`. La elección y el verde
actuales son provisionales. Para títulos, usar `headingFonts[site.typography]`.

```sh
npx shadcn@latest add nombre-del-componente
```

## Calidad

```sh
npm run format
npm run check:staged
npm run check:fast
npm run check:full
```

Lefthook ejecuta `check:staged` antes del commit. Este comando revisa todo el código
por ser una base pequeña: Biome y los tres controles de CSS, tamaño y contenedores.
`check:fast` agrega `astro check`; `check:full` agrega el build. GitHub Actions
repite `check:full` en cada push a main y pull request.

Los controles de UI están basados en las plantillas de frontend del proyecto de
configuración del equipo. Son heurísticos, no sustituyen la revisión visual.
Biome excluye `.astro` porque su análisis parcial del frontmatter produce falsos positivos; los componentes Astro se verifican además
con `astro check` y los controles de UI.

## Material de referencia

La carpeta local `info/` conserva las 24 imágenes y la guía PDF entregadas. No forma
parte de `public/` ni se publica con el sitio. Contiene material de consulta y tarifas
comerciales pendientes de validar; no se incorpora automáticamente al repositorio.

Antes de publicar el sitio definitivo hay que acordar contenidos, tarifas, contacto,
imágenes, idiomas y flujo de reservas; configurar el dominio y retirar el `noindex`.
