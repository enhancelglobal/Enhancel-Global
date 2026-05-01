# SignalStack Landing Page

SignalStack is a polished product landing page for an operating workspace aimed at scaling leadership teams. The page presents a clear product narrative with a hero section, feature highlights, testimonials, a call-to-action, and a Netlify-powered newsletter signup in the footer.

## Key Technologies

- TanStack Start for the React application framework
- TanStack Router for file-based routing
- React 19 for UI composition
- Tailwind CSS 4 for styling
- Lucide React for interface icons
- Netlify Forms for newsletter submissions
- Netlify Vite plugin for TanStack Start deployment

## Local Development

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The local Vite server runs on port `3000` by default. For Netlify feature emulation, use Netlify Dev:

```bash
/opt/buildhome/node-deps/node_modules/.bin/netlify dev
```

Netlify Forms are registered at deploy time from `public/newsletter-form.html`, so newsletter submissions should be verified on a deployed Netlify preview.
