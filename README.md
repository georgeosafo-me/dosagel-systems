# Dosagel Systems — Official Website & Interactive Product Showroom

Production web application built with **React 19**, **TypeScript**, **Vite 6**, and **Tailwind CSS v3.4**, showcasing the products, engineering services, AI innovations & training programs, and STEM publishing studio of **Dosagel Systems**.

## Quick Start

> Note: This workspace uses **pnpm** backed by `D:\.pnpm-store\v10` (configured via `.npmrc`).

```powershell
pnpm install
pnpm dev
```

## Production Build

```powershell
pnpm run build
```

This runs TypeScript strict project checks (`tsc -b`) followed by `vite build`, outputting static assets to `dist/`.

## Customizing Products, Links & Contact Info

All product entries, live URLs, privacy links, service pillars, and AI training tracks live in:
- `src/data/catalog.ts`
- `src/types.ts`

Product icons and screenshots are stored in `public/assets/products/`.

## Deployment

The `dist/` folder is ready for static deployment on **Firebase Hosting**, **Vercel**, **Cloudflare Pages**, or **GitHub Pages**.
