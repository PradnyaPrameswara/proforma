# ProForma

Static multi-page site for a fictional architecture and interior design studio. Built with **Astro 7**, **React 19** islands, **Tailwind CSS 4**, **shadcn/ui** on **UI SDK**, and **GSAP**.

The content comes from the [ProForma template by Digital Butlers](https://webflow.com/templates/html/proforma-db-website-template). The design and code are a separate implementation. No Webflow markup, script, style or hosted asset is used; the original export exists only in Git history (commit `1a2797f7bac05b5352415c668bfce891d5aa8c99`).

## Develop

```sh
npm ci
npm run dev
```

Needs Node 22.18 or newer, which runs the TypeScript files in `scripts/` directly.

## Validate

```sh
npm run lint
npm run guard
npm run check
npm run build
npm run guard -- --dist
npx playwright-core install chromium
npm run qa:browser
```

`qa:browser` picks a free port. Set `CHROMIUM_PATH` to use a browser that is already installed.

## Structure

- `src/pages/`: routes
- `src/components/sections/`: page sections; `src/components/ui/`: shadcn components on UI SDK
- `src/components/*.tsx`: React islands (newsletter form, project filter, review carousel), loaded when scrolled into view
- `src/content/`: blog posts, projects, services, team and FAQ as Markdown, validated by `src/content.config.ts`
- `src/data/`: section copy, navigation, reviews and developer credit
- `src/assets/`: WebP sources (longest side 1920px); Astro generates the responsive sizes
- `src/scripts/`: all scroll and entrance animation, and the project filter transition
- `src/styles/global.css`: design tokens. `/style-guide` shows them.

## Deploy

Every push to `main` runs the checks in `.github/workflows/frontend-checks.yml` and then publishes the tested build to GitHub Pages. Pull requests run the same checks without publishing. **Settings > Pages > Source** must be set to **GitHub Actions**.

Two settings control the result. Set them under **Settings > Secrets and variables > Actions > Variables**, or in `.env` for a local build (copy `.env.example`).

| Variable | Effect | Without it |
| --- | --- | --- |
| `SITE_URL` | Public address, `https`, with the folder if there is one. Sets canonical links, social image URLs, the sitemap and the folder that every link starts with | On GitHub: the Pages address of this repository. Locally: a preview at the root, without canonical links or sitemap |
| `ALLOW_INDEXING` | `true` lets search engines list the site and adds the sitemap to `robots.txt` | `false`: every page carries `noindex` |

Keep `ALLOW_INDEXING` off until the content in [LAUNCH_CHECKLIST.md](LAUNCH_CHECKLIST.md) is real.

### Use your own domain

1. Add the domain under **Settings > Pages > Custom domain** and follow the DNS steps shown there.
2. Set the `SITE_URL` variable to `https://your-domain`.
3. Run the **Check and deploy** workflow on `main` again.

### Test the GitHub Pages build locally

```sh
export SITE_URL=https://pradnyaprameswara.github.io/property-landingpage-prototype
npm run build
npm run guard -- --dist
npm run qa:browser
```
