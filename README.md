# project-noin.com

AkaiCon-branded holding page for **project-noin.com**. A tiny, zero-JS static site built
with [Astro](https://astro.build) and themed with **Tanuki**, AkaiCon's design language
(`@arwilczek90/tanuki`). It tells visitors the domain is owned by AkaiCon, links them to
[akaicon.com](https://akaicon.com), and has a placeholder **history** section to fill in
later. Deployed on Cloudflare Pages.

## Stack

- **Astro** (static output → `dist/`), no SSR adapter.
- **Tanuki** (`@arwilczek90/tanuki`) — a pure-CSS design system. Imported once in
  `src/styles/global.css`; the page uses its `.tk-*` component and `.t-*` typography classes
  and CSS-variable design tokens. No React / framework runtime.
- The only client JS is a ~6-line inline script in `src/layouts/BaseLayout.astro` that makes
  Tanuki's `data-theme="auto"` follow the visitor's OS light/dark setting.

## Prerequisites: GitHub Packages auth

Tanuki is published to **GitHub Packages** (`https://npm.pkg.github.com`), not the public
npm registry. Installing it requires a GitHub **Personal Access Token** with the
`read:packages` scope, exposed as the `NODE_AUTH_TOKEN` environment variable. The committed
`.npmrc` references that variable (`_authToken=${NODE_AUTH_TOKEN}`) — **the token itself is
never committed**.

```sh
export NODE_AUTH_TOKEN=<your GitHub PAT with read:packages>
```

(If you already have the `@arwilczek90` token configured in your global `~/.npmrc`, local
installs work without setting this — but CI/Cloudflare always needs the env var.)

## Local development

```sh
npm install          # needs NODE_AUTH_TOKEN (see above)
npm run dev          # dev server at http://localhost:4321
npm run build        # production build → dist/
npm run preview      # serve the production build locally
```

## Editing the page

- **Copy & branding:** `src/pages/index.astro` (hero message, CTA) and
  `src/layouts/BaseLayout.astro` (page `<title>`, meta/OG tags).
- **History section:** the placeholder card and `IMAGE 1/2/3` figures in
  `src/pages/index.astro` are marked with `TODO(akaicon)` comments. Replace the placeholder
  paragraphs with real copy, and swap the `<figure>` placeholders for real images — drop
  files into `public/history/` and reference them as `/history/<file>` (anything in `public/`
  is served from the site root).
- **Styling:** page-specific layout lives in `src/styles/global.css`; reach for Tanuki tokens
  (`var(--s-5)`, `var(--akai-red)`, `var(--r-4)`, etc.) to stay on-brand.

## Deploying to Cloudflare Pages (dashboard Git integration)

1. Push this repo to GitHub.
2. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**,
   and select this repository.
3. Build settings:
   - **Framework preset:** Astro (or "None")
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. **Environment variables** (set for both **Production** and **Preview**):
   - `NODE_AUTH_TOKEN` = a GitHub PAT with `read:packages` (so the build can install Tanuki)
   - `NODE_VERSION` = `24`
5. Save and deploy. The first build will fail loudly if `NODE_AUTH_TOKEN` is missing.
6. After the first successful deploy, add the custom domain **project-noin.com** under the
   Pages project's **Custom domains** tab.

> `wrangler.toml` is included so you can also preview/deploy from the CLI
> (`npx wrangler pages dev dist`, `npx wrangler pages deploy dist`) if you prefer — but the
> dashboard Git integration above is the primary path and needs no extra setup.
