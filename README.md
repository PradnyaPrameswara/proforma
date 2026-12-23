# ProForma

Static multi-page site for a fictional architecture and interior design studio. Built with **Astro 7**, **React 19** islands, **Tailwind CSS 4**, **shadcn/ui** on **UI SDK**, and **GSAP**.

The content comes from the [ProForma template by Digital Butlers](https://webflow.com/templates/html/proforma-db-website-template). The design and code are a separate implementation. No Webflow markup, script, style or hosted asset is used; the original export exists only in Git history (commit `1a2797f7bac05b5352415c668bfce891d5aa8c99`).

## Develop

```sh
npm ci
npm run dev
```

## Validate

```sh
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
- `src/components/sections/`: page sections; `src/components/ui/`: shadcn components
- `src/content/`: blog posts, projects, services, team and FAQ as Markdown, validated by `src/content.config.ts`
- `src/data/`: section copy, navigation, reviews and developer credit
- `src/assets/`: WebP sources (longest side 1920px); Astro generates the responsive sizes
- `src/scripts/motion.ts`: all scroll and entrance animation
- `src/styles/global.css`: design tokens. `/style-guide` shows them.

## Deploy

`npm run build` writes a static site to `dist/`, which any static host can serve. Going live needs one setting, `SITE_URL`: the public address, `https`, without a path.

- **On a host:** add `SITE_URL` to the production environment variables and rebuild. The build command is `npm run build`, the output folder is `dist`, and Node must be 22.12 or newer.
- **On your machine:** `cp .env.example .env`, fill in `SITE_URL`, then `npm run build`.

| | `SITE_URL` set | `SITE_URL` empty |
| --- | --- | --- |
| Canonical links and `og:url` | Yes | Left out |
| Social image URLs | Absolute | Relative to the site |
| `sitemap-index.xml` | Yes | Left out |
| `robots.txt` | Allows search engines, links the sitemap | Blocks search engines |

Set it for production only, so preview deployments stay out of search results. A value that is not an `https` address, or that has a path, stops the build. After deploying, open `/robots.txt` and check that it names your domain.

[LAUNCH_CHECKLIST.md](LAUNCH_CHECKLIST.md) lists the content that still has to be supplied.
