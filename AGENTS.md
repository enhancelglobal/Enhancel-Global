# AGENTS.md

This project is a TanStack Start landing page for SignalStack, a fictional operating workspace for scaling leadership teams. The application is deployed on Netlify and uses Netlify Forms for newsletter capture.

## Architecture

- `src/routes/__root.tsx` defines the root document, global CSS import, and page metadata.
- `src/routes/index.tsx` contains the full landing page experience, including navigation, hero, product dashboard preview, feature highlights, testimonials, CTA, and newsletter footer.
- `src/styles.css` defines global theme tokens, base typography, page background texture, dashboard shell styling, and responsive feature-card offsets.
- `public/newsletter-form.html` is a hidden static form skeleton used by Netlify to register the React-rendered newsletter form at build time.
- `vite.config.ts` wires together TanStack Start, React, Tailwind CSS, TypeScript path aliases, and Netlify deployment support.

## Key Decisions

- The landing page is intentionally focused on one product story instead of a generic SaaS template. The design uses a restrained editorial palette, asymmetric feature layout, and an in-page dashboard preview to make the product feel concrete.
- Newsletter submissions use AJAX against `/newsletter-form.html` with `application/x-www-form-urlencoded` encoding. This avoids TanStack Start SSR interception and lets Netlify Forms process the submission.
- The static form skeleton in `public/` must stay in sync with the React newsletter form fields. If fields are added to the visible form, add them to `public/newsletter-form.html` too.
- The app does not currently use a shared component library beyond Lucide icons and Tailwind utility classes. Keep new abstractions small unless repeated UI patterns emerge.

## Coding Conventions

- Components use PascalCase. Helpers and local state variables use camelCase.
- Prefer type-only imports from React when only types are needed.
- Keep route files focused on page-level composition.
- Use Tailwind utilities for layout and component styling, with global CSS reserved for theme tokens, page-wide effects, and reusable non-component styling.
- Preserve accessibility basics: semantic sections, labels for form fields, keyboard focus states, and useful status messaging.

## Development Commands

```bash
npm run dev
```

```bash
npm run build
```

Use Netlify Dev when testing platform behavior such as forms:

```bash
/opt/buildhome/node-deps/node_modules/.bin/netlify dev
```
