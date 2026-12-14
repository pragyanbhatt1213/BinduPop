# BinduPop

Hand-painted mandala mirrors and wall art, made slowly, dot by dot.

## Project Structure

- `src/assets/art/` — Artwork photos (optimized at build time via Astro)
- `src/data/gallery.ts` — Gallery items and site configuration
- `src/components/` — Page sections and interactive lightbox
- `public/` — Static assets (`favicon.svg`, `og-bindupop.jpg`)

## Local Development

```bash
npm install
npm run dev
```

## Scripts

- `npm run build` — Build the static site into `dist/`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Sync Astro types and run TypeScript type-checking
- `npm test` — Run unit tests

## Deploying to Vercel

This project is configured as a static Astro site via `vercel.json` (`outputDirectory: "dist"`). Push to GitHub and import the repository in Vercel, or run `vercel` from the project root.
