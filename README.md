# JOSH! landing page

Static-first Astro landing page for JOSH! instant-dissolving energy powder. The supplied updated pouch artwork is the product image; supporting lifestyle images are optimized local WebP files.

## Run locally

```sh
npm install
npm run dev
```

## Validate and build

```sh
npm run check
npm run build
npm run preview
```

Astro writes the production site to `dist/`.

## Deploy to Cloudflare Pages

Create a Cloudflare Pages project connected to this repository and set:

- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Node.js version:** 22.23.4 or newer

This is a static Astro site and does not require a server adapter or runtime functions.

## Before launch

- Replace `hello@yourdomain.com` with the approved contact address.
- Connect the launch CTA to the actual mailing-list or ordering flow.
- Publish approved privacy and terms pages.
- Verify the final product formulation, caffeine amount and serving basis; the supplied artwork says “100 mg caffeine” but does not establish a serving basis.
- Replace social links with the official JOSH! accounts.
