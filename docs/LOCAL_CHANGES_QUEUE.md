# Local WP Changes Queue — Staging & Production Promotion Tracker

**Source of truth for every change made on Local (`https://oceanview.local/`) that has not yet been uploaded to WPE Staging (`oceanviewstg.wpengine.com`) or Production (`oceanviewlife.com`).**

> **Rule for all devs & AI agents:** Whenever you modify any file or WP Admin setting on Local (`~/Local Sites/oceanview/`), log a row here immediately, commit theme edits to private `MattybotStew/oceanview-wp-theme`, and run `npm run mirror:sync` so `wp-mirror/` stays exact. **Never upload to WPE staging or production until Matt explicitly says go.**

---

## 1. Ready on Local — Pending Staging Upload

### Files to Upload via SFTP (when Matt says go)
1. `wp-content/themes/oceanviewlife/footer.php`
2. `wp-content/themes/oceanviewlife/oceanview-wpbakery.css`
3. `wp-content/plugins/tcm-vc/class/vc_featured_post.php`
4. `wp-content/plugins/tcm-vc/class/vc_products_accordion_details.php`

### Active Queue

| # | Date | Change | Layer | Exact Target / Commit | Local | Mirror | Staging | Prod |
|---|---|---|---|---|:---:|:---:|:---:|:---:|
| 01 | 2026-12-19 | Guard Ninja Popups 4.7.5 `window.snp_resp` against empty `#snp_popup` (eliminates jQuery `#` SyntaxError on `/professionals/`, `/sales-tools/`, `/product-brochures/`, `/agent-portal/`) | Theme | `oceanviewlife/footer.php` (`9470dc9`) | ✅ | ✅ | ⏳ | ⏳ |
| 02 | 2026-12-19 | Add `html, body { overflow-x: clip; }` (`/pickleball/` `+130px` desktop overflow → `0px`), boost `.ov-prd-card--dark .ov-prd-rate-lbl` contrast (`0.55 → 0.78`), and clear all `<44px` mobile tap targets across all 92 pages (`92 → 0`) | Theme | `oceanviewlife/oceanview-wpbakery.css` (`9470dc9`, `c39335d`) | ✅ | ✅ | ⏳ | ⏳ |
| 03 | 2026-12-19 | Render `/blog/` featured hero heading as `<h1 class="ov-h2">` (`h1=0 → h1=1`) | Plugin (`tcm-vc`) | `tcm-vc/class/vc_featured_post.php:91` | ✅ | ✅ | ⏳ | ⏳ |
| 04 | 2026-12-19 | Add `'extra_class' => ''` default + `esc_attr()` (clears PHP 8.2 `Undefined variable $extra_class` warning) | Plugin (`tcm-vc`) | `tcm-vc/class/vc_products_accordion_details.php:146-158` | ✅ | ✅ | ⏳ | ⏳ |

---

## 2. Prototype / Exploration in Static Clone (`wp-mirror/`, `http://localhost:4174/`) — Not Yet Applied to Local WP

> Changes below are **live ONLY in the `wp-mirror/` static clone** so Matt can inspect and iterate safely without touching Local WP (`~/Local Sites/oceanview/`), Staging, or Production. Once approved, port them into `oceanviewlife` / `tcm-vc` on Local WP and promote to Section 1.

| # | Priority | Change | Target (when promoted to Local WP) | Mirror (`:4174`) | Local WP | Staging | Prod | Notes |
|---|---|---|---|:---:|:---:|:---:|:---:|---|
| B01 | P1 | Solve `PROFESSIONALS` double-popup flow: kept 2 links (`Agent Portal`, `Sales Tools`) + `View all professional resources ›` + `"For licensed financial professionals only."`; clicking any link in Popup #1 sets `snp_snppopup-welcome2221=1; path=/; SameSite=Lax` so Popup #2 only fires on direct landings; full-card border hover + chevron nudge + `44×44` close btn | `oceanviewlife/header.php`, `oceanview-wpbakery.css` | ✅ | ⏳ | ⏳ | ⏳ | Verified both paths in Playwright (Path A skips `#2221`; Path B direct visit fires `#2221`) |
| B02 | P1 | Home `<h1>` & card/banner headings aligned to upright `400` weight (removed `800` + italic overrides); LPL hero & closing banner upright accent | `oceanview-wpbakery.css` | ✅ | ⏳ | ⏳ | ⏳ | Verified on `/` & `/lpl-landing-page/` (`w400`, `fontStyle: normal`) |
| B03 | P1 | Dark-hero eyebrow contrast (`#2494C1` → `#70BABF`) on Products, MYGA, FIA, Client Resources, navy bands, and dark CTA banners | `oceanview-wpbakery.css` | ✅ | ⏳ | ⏳ | ⏳ | Verified `rgb(112, 186, 191)` on `/products/` & `/client-resources/` |
| B04 | P1 | Fix `/rates/` `<h1>` font fallback (`"Editorial New"` → `"PP Editorial New"` via `.ov-h1..h3` `--ov-ff-display` + `"Editorial New"` `@font-face` alias) | `oceanview-wpbakery.css` | ✅ | ⏳ | ⏳ | ⏳ | Verified `PP Editorial New` loaded & rendered on `/rates/` |
| B05 | P1 | Fix mobile `/products/` sticky sub-nav: slide away via `.is-past` once scrolled past product catalog (never covers footer, zero layout jump) & fit both category pills side-by-side (`175×44`, zero clipping) at `390px` | `oceanview-wpbakery.css`, `tcm-vc/class/vc_prd_scrollspy_nav.php` | ✅ | ⏳ | ⏳ | ⏳ | Verified at `390×844` (stuck + footer) |

---

## 3. Planned Backlog (Not Yet Applied Anywhere)

| # | Priority | Planned Change | Layer | Target | Notes |
|---|---|---|---|---|---|
| B06 | P1 | Fix 3 live copy typos + `/rates/` comma spacing (`"4 Artices"`, `"Anual"`, lowercase `"credits are calculated..."`, `"2,3,4, 5,6, 7"`) | WP Admin DB | Posts `#7502`, `#61`, `#7580`, `#6158` | Manual WP Admin edits (never push Local DB) |
| B07 | P2 | Compress `/blog/` 5 uncompressed PNGs (`11.67 MB` payload) & `>1 MB` hero WebPs on Home/MYGA/FIA; audit BugHerd widget & double-loaded reCAPTCHA (`359 KB × 2`) | Media / Plugins | `wp-content/uploads/` + WPCode/plugins | Major LCP / Core Web Vitals win |
| B08 | P2 | Compliance sign-off on ACF shared rates (`reviewed_date` on FIA, `valid_through`, withheld products) + `oceanviewstg.wpengine.com` search-replace across 25 pages at prod cutover | WP Admin / WPE | Shared Rates ACF + Prod DB | See [`docs/PROD_CUTOVER_CHECKLIST.md`](PROD_CUTOVER_CHECKLIST.md) |

---

## 4. Promoted to Staging / Production (Archive)

| Date | What | Target | Environment | Verified |
|---|---|---|---|---|
| 2026-12-14 | Baseline sync (`45c81d7`): `oceanview-wpbakery.css` (372,582 B), `header.php` (`hide_main_nav`), `inc/shared-rates*.php` (env gate removed), `library/dist/*` | `oceanviewlife` theme | Staging (`oceanviewstg.wpengine.com`) | ✅ SHA-1 `50298a02…` matched 2026-12-18 |
