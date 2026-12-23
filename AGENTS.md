# Project agent rules

ProForma is an Astro-first static site for a fictional architecture studio.

## Framework and UI
- Astro 7, TypeScript strict, React 19 islands, Tailwind CSS 4.
- shadcn components use UI SDK (`components.json` style `ui-sdk-nova`). Read `node_modules/@ui-sdk/react/docs/llms.txt` before using it. Both `@ui-sdk` packages are betas: pin them to the same exact version.
- UI SDK runs the interactive parts: the newsletter form (`Field`, `Input`, `Button`), the project filter (`SegmentedControl`) and the review carousel (`Carousel`). Each is a `client:visible` island. Wrap a UI SDK part in `src/components/ui/` before you use it.
- Everything else stays Astro markup without React. The mobile menu is on every page, so it uses a native `dialog` that needs no React. Do not add a component or package solely for completeness.
- Pass headings and links into an island as slots, so they stay static and `motion.ts` can animate them.
- Do not use Radix UI, Base UI, jQuery, Webflow scripts, styles or class names, or React effect hooks. `npm run lint` and `npm run guard` enforce this.

## Design
- Identity: hard color planes that butt edge to edge, square corners, photography cropped to the plane. Palette ink, vermilion, sky, ground and white; Archivo, wide for headlines (`display` utility). Tokens live in `src/styles/global.css`.
- This site must stay visually distinct from the Archipro site in `property-website-prototype`.
- Style with Tailwind utilities. Add plain CSS only for markup without classes, such as Markdown bodies.

## Motion
- GSAP is the animation engine. Scroll and entrance motion belongs in `src/scripts/motion.ts` inside its `gsap.matchMedia()` context, which handles cleanup and reduced motion. `src/scripts/project-grid.ts` animates the project filter and is called from its change handler. CSS transitions are fine for hover states.
- Content must be complete and visible without JavaScript or motion.

## Content and images
- Blog, projects, services, team and FAQ are content collections; keep `src/content.config.ts` in step.
- Images go in `src/assets` as WebP with a descriptive name and longest side of at most 1920px, and render through `Photo.astro`. The favicon, touch icon and social images stay PNG or JPEG for compatibility.
- Links stay on this site. The only external links are the developer credit in the footer; `npm run guard -- --dist` enforces this and fails on dead links and unlinked pages.
- Every section has an index page: `/services`, `/projects`, `/team`, `/reviews`, `/blog`, `/faq`. Detail pages live under it and carry a `Breadcrumb`.
- Do not invent business facts. Leave unknown values empty: the site hides them. Track them in `LAUNCH_CHECKLIST.md`.
- `site-url.ts` is the only code that reads `SITE_URL`. Never hardcode the domain or folder.
- The site is served from a folder on GitHub Pages. Pass plain `<a>` paths through `to()` and `public/` files through `file()` from `src/lib/url.ts`. `Action`, `RowLink`, `Breadcrumb` and Markdown links already do this, so give them paths such as `/faq`.
- The newsletter has no backend. Do not present its message as a real subscription.

## Verification and delivery
- Run `npm run lint`, `npm run guard`, `npm run check`, `npm run build`, `npm run guard -- --dist` and `npm run qa:browser` for frontend changes.
- Keep commits narrowly scoped and use sequential stacked PRs. Don't merge or deploy without explicit approval.
- Report changed files, verification results and unresolved deviations briefly.
