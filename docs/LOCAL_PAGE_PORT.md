# Local WordPress pages ported into the repo

Source: `https://oceanview.local` (page sitemap, 86 pages). Repo routes live in `src/components/Page.jsx`.

## What is ported (19 pages)

| Repo route | Local page |
|---|---|
| `cetera-advisor-resources` | `/cetera-advisor-resources/` |
| `conversion` | `/conversion/` |
| `fia-myga-sales-tools` | `/fia-myga-sales-tools/` |
| `get-appointed-now` | `/get-appointed-now/` |
| `harbourview-myga-or-currentrate-myga` | `/harbourview-myga-or-currentrate-myga/` |
| `join-our-email-list` | `/join-our-email-list/` |
| `leave-a-legacy` | `/leave-a-legacy/` |
| `lpl-advisor-resources` | `/lpl-advisor-resources/` |
| `myga-sales-tools` | `/myga-sales-tools/` |
| `pickleball` | `/pickleball/` |
| `equal-weight-allocation` | `/products/equal-weight-allocation/` |
| `fixed-interest-strategy-fia-oceanview` | `/products/fixed-interest-strategy-fia-oceanview/` |
| `msci-world-fixed-indexed-annuity` | `/products/msci-world-fixed-indexed-annuity/` |
| `fia-annuity-rates` | `/professionals/fia-annuity-rates/` |
| `thought-leadership-lp` | `/thought-leadership-lp/` |
| `thought-leadership-navigating-your-retirement` | `/thought-leadership-navigating-your-retirement/` |
| `topsider-fia-contact-page` | `/topsider-fia-contact-page/` |
| `topsider-fia-illustration-page` | `/topsider-fia-illustration-page/` |
| `webinar-karen-hao` | `/webinar-karen-hao/` |

## Not ported (decided)

- `sitemap`, `email-preference-settings`: WordPress utilities, not designed pages.
- `financial-calculator`, `fixed-indexed-annuity-calculator`: these are interactive illustrators. Porting them needs a tool build, so they're a separate decision.
- Content-type pages (blog, press releases, state application archives, category archives): kept in WordPress.

## How it is built

- `src/data/localPages/*.json` holds the text, headings, links and image list for each page, generated from the rendered local pages. Images are copied to `public/assets/local/<page>/`.
- `src/data/localPages/index.js` maps repo routes to that data, and maps local links to repo routes (`linkMap.json` covers the 63 pages that already existed).
- `src/components/LocalPage.jsx` renders the data with the shared `PageHero`. It is structure and copy only.

## Known gaps

- **Layout parity:** not checked against local yet. Each page still needs the same style comparison we did for the product pages.
- **Forms:** Gravity Forms on the contact, signup and conversion pages are not rendered. Only the surrounding text appears.
- **Local staging links:** some local links point to `oceanviewstg.wpengine.com`. These are resolved to repo routes where a route exists; the rest show as plain text.
- **Salesforce PDF links:** kept as external links, as in local.
