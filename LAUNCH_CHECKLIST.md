# Launch checklist

What the site still needs from its owner. Empty values are hidden on the site, so nothing here shows visitors dummy contact details or filler text. Items marked **visible** are on the site today and read as real.

## Must have

| # | Item | Where | Now | Needed |
| --- | --- | --- | --- | --- |
| 1 | Site address | `SITE_URL` in the host's environment or `.env` | Empty. Builds are previews: no canonical links, no sitemap, `robots.txt` blocks search engines | Final domain, `https://`, no path. Example: `https://example.com` |
| 2 | Email | `src/data/site.ts`, `contact.email` | Empty, hidden. The template used an address on a domain you do not own | Public email address |
| 3 | Phone | `src/data/site.ts`, `contact.phone` | Empty, hidden | International format: `+62 812 3456 7890`. Leave empty to publish none |
| 4 | Address | `src/data/site.ts`, `contact.address` | Empty, hidden | One entry per printed line. Leave empty to publish none |
| 5 | Newsletter | `src/components/NewsletterForm.tsx` | **Visible.** Checks the address, then says nothing was sent or stored. `src/content/faq/what-to-do-about-technical-problems.md` says the same and must change with it | Provider (for example Buttondown, Mailchimp, Resend), or a decision to remove the form. Section copy is `newsletter` in `src/data/site.ts` |
| 6 | Client reviews | `src/data/reviews.ts` | **Visible** on the home page and `/reviews`. 16 invented template reviews. `emma-b`, `sarah-wilson` and `emma-y` stop mid-sentence and end in an ellipsis | Real quotes with the client's permission: name, quote, and `featured: true` for the home page. Otherwise remove the section |
| 7 | Client logos | `src/components/sections/Logos.astro`, `src/assets/logos/` | **Visible.** 8 fictional companies | Real clients' logos with permission (WebP or SVG), or remove the section |
| 8 | Projects | `src/content/projects/*.md` | **Visible.** 16 invented projects with client, budget, date and location. Some name real public bodies as clients (City of Seattle, City of Chicago, Public Library Association) | Real projects, or a label saying they are concepts. Photos and categories often do not match the text; two pairs are near duplicates (`the-green-bridge` and `the-green-bridge-urban`, `the-urban-oasis` and `urban-oasis`); `line-living`, `line-tower` and `skyline-tower` share one description |
| 9 | Team | `src/content/team/*.md`, photos in `src/assets/photos/team-*.webp` | **Visible.** 5 invented people with experience claims. Dummy email and phone removed | Real name, role, short bio, photo (portrait, at least 840px wide). `email` and `phone` are optional |
| 10 | Prices | `src/content/services/*.md`, `priceUsd` | **Visible.** Template prices, $300 to $2,000 | Real starting price in US dollars per service, or a decision to hide prices |
| 11 | Privacy policy | `src/pages/privacy-policy.astro` | **Visible.** Describes what the code does today | Your approval, legal entity name, and hosting provider. Must be revised when the newsletter or analytics go live |
| 12 | Template and photo rights | `src/pages/licenses.astro` | **Visible.** Credits Digital Butlers, Unsplash, Pexels and Midjourney by name. The links to their websites were removed | Confirmation that you hold a license for the template's text and images, and whether it requires a link back to the author |

## Should have

| # | Item | Where | Now | Needed |
| --- | --- | --- | --- | --- |
| 13 | Cancellation terms | `src/content/faq/can-i-cancel-a-project.md` | **Visible.** Says the terms are not published and lists what to settle first | Notice period, payments already made, ordered materials, ownership of drawings, pausing |
| 14 | Payment terms | `src/content/faq/do-you-work-without-prepayment.md` | **Visible.** Says the terms are not published and lists what to ask for | Deposit, payment stages, refund rule, accepted methods |
| 15 | Support and feedback | `src/content/faq/how-to-contact-technical-support.md`, `where-to-leave-feedback.md` | **Visible.** Both send visitors to `/contact`, which has no phone or email until items 2 and 3 are filled in | Channel to use, and a reply time if you want to promise one |
| 16 | Service scope and process | `src/content/faq/what-is-included-in-each-service.md`, `how-does-a-project-run.md` | **Visible.** Summarized from the template's service pages | Confirm the scope and stages match how you work |
| 17 | Brand | `src/data/site.ts` (`site`), `src/components/Wordmark.astro`, `public/og.png`, `public/favicon.svg` | **Visible.** Template name "ProForma" with a new mark | Confirm or supply name, logo (SVG) and a one-sentence description |
| 18 | Service promises | `src/data/site.ts` (`principles`, `advantages`, `about`) | **Visible.** Claims online shopping, delivery and payment options, and furniture for sale | Confirm what the studio really offers, or supply new copy |
| 19 | Blog | `src/content/blog/*.md`, photos in `src/assets/photos/author-*.webp` | **Visible.** 6 template articles from 2024 by 4 invented authors | Real authors and dates, new articles, or a decision to remove the blog |
| 20 | Social profiles | Not on the site | Removed: they pointed to the template's author | Studio profile URLs, if any |
| 21 | Hosting | Not configured | No host or deploy workflow | Which host to use |
