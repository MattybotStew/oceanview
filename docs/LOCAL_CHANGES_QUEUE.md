# Local WP Changes Queue — Staging & Production Promotion Tracker

**Source of truth for every change made on Local (`https://oceanview.local/`) that has not yet been uploaded to WPE Staging (`oceanviewstg.wpengine.com`) or Production (`oceanviewlife.com`).**

> **Rule for all devs & AI agents:** Whenever you modify any file or WP Admin setting on Local (`~/Local Sites/oceanview/`), log a row here immediately, commit theme edits to private `MattybotStew/oceanview-wp-theme`, and run `npm run mirror:sync` so `wp-mirror/` stays exact. **Never upload to WPE staging or production until Matt explicitly says go.**

---

## 1. Ready on Local — Pending Staging Upload

### Files to Upload via SFTP (when Matt says go)
1. `wp-content/themes/oceanviewlife/header.php`
2. `wp-content/themes/oceanviewlife/footer.php`
3. `wp-content/themes/oceanviewlife/oceanview-wpbakery.css`
4. `wp-content/plugins/tcm-vc/class/vc_featured_post.php`
5. `wp-content/plugins/tcm-vc/class/vc_products_accordion_details.php`
6. `wp-content/plugins/tcm-vc/class/vc_prd_scrollspy_nav.php`

### Active Queue

| # | Date | Change | Layer | Exact Target / Commit | Local | Mirror | Staging | Prod |
|---|---|---|---|---|:---:|:---:|:---:|:---:|
| 01 | 2026-12-19 | Guard Ninja Popups 4.7.5 `window.snp_resp` against empty `#snp_popup` (eliminates jQuery `#` SyntaxError on `/professionals/`, `/sales-tools/`, `/product-brochures/`, `/agent-portal/`) | Theme | `oceanviewlife/footer.php` (`9470dc9`) | ✅ | ✅ | ⏳ | ⏳ |
| 02 | 2026-12-19 | Add `html, body { overflow-x: clip; }` (`/pickleball/` `+130px` desktop overflow → `0px`), boost `.ov-prd-card--dark .ov-prd-rate-lbl` contrast (`0.55 → 0.78`), and clear all `<44px` mobile tap targets across all 92 pages (`92 → 0`) | Theme | `oceanviewlife/oceanview-wpbakery.css` (`9470dc9`, `c39335d`) | ✅ | ✅ | ⏳ | ⏳ |
| 03 | 2026-12-19 | Render `/blog/` featured hero heading as `<h1 class="ov-h2">` (`h1=0 → h1=1`) | Plugin (`tcm-vc`) | `tcm-vc/class/vc_featured_post.php:91` | ✅ | ✅ | ⏳ | ⏳ |
| 04 | 2026-12-19 | Add `'extra_class' => ''` default + `esc_attr()` (clears PHP 8.2 `Undefined variable $extra_class` warning) | Plugin (`tcm-vc`) | `tcm-vc/class/vc_products_accordion_details.php:146-158` | ✅ | ✅ | ⏳ | ⏳ |
| 05 | 2026-12-19 | Complete all 14 `PP Editorial New`/`PP Mori` `@font-face` rules + `"Editorial New"` alias (fixes `/rates/`, `/contact-us/`, `/compliance-corner/` fallback); standardize **all hero `<h1>` headings sitewide to `800` Ultrabold** (`PPEditorialNew-Ultrabold.otf`) with **`800 italic`** (`PPEditorialNew-UltraboldItalic.otf`) on hero `<em>` accents per Matt's Dec 19 call; keep section `<h2>`/`<h3>` & `td.ov-cr-rate` cells at clean `400` | Theme | `oceanviewlife/oceanview-wpbakery.css` (`b3e05fa`, `7def0dd`) | ✅ | ✅ | ⏳ | ⏳ |
| 06 | 2026-12-19 | `PROFESSIONALS` single-step popup (`B01`): keep 2 links (`Agent Portal`, `Sales Tools`) + `View all professional resources ›` + `"For licensed financial professionals only."`; clicking any link sets `snp_snppopup-welcome2221=1; path=/; SameSite=Lax` so Popup #2 only fires on direct landings; full-card border hover, chevron nudge, `44×44` close btn | Theme | `oceanviewlife/header.php`, `oceanview-wpbakery.css` (`0f21f8f`) | ✅ | ✅ | ⏳ | ⏳ |
| 07 | 2026-12-19 | Dark-hero eyebrow WCAG contrast (`B03`): `#2494C1` → `#70BABF` on Products, MYGA, FIA, Client Resources, navy bands, and dark CTA banners | Theme | `oceanviewlife/oceanview-wpbakery.css` (`0f21f8f`) | ✅ | ✅ | ⏳ | ⏳ |
| 08 | 2026-12-19 | Mobile `/products/` sticky sub-nav (`B05`): slide away via `.is-past` once scrolled past product catalog (never covers footer, zero layout jump) + fit both category pills side-by-side (`175×44`, zero clipping) at `390px` | Theme + Plugin (`tcm-vc`) | `oceanview-wpbakery.css` (`0f21f8f`), `tcm-vc/class/vc_prd_scrollspy_nav.php` | ✅ | ✅ | ⏳ | ⏳ |
| 09 | 2026-12-19 | Fix 4 copy typos (`B06`): `#7502` (`/insights/` `"4 Artices"` → `"4 Articles"`), `#61` (`/products/` `"Anual"` → `"Annual"`), `#7580` (`/products/fia-overview/` `"credits are calculated"` → `"Credits are calculated"`), `#6158` (`/rates/` `"2,3,4, 5,6, 7"` → `"2, 3, 4, 5, 6, 7"`) | WP Admin DB (manual on Staging) | Posts `#7502`, `#61`, `#7580`, `#6158` | ✅ | ✅ | ⏳ | ⏳ |
| 10 | 2026-12-19 | Remove 3 dead/duplicate render-blocking `<head>` tags (`B07` Phase 1): duplicate Font Awesome 5.15.4 (`functions.php:215` loads 6.7.2) + unused GSAP 3.12.5 & ScrollTrigger (`0` uses across all 192 pages) | Theme | `oceanviewlife/header.php` (`6aafbde`) | ✅ | ✅ | ⏳ | ⏳ |
| 11 | 2026-12-19 | Compress 117 oversized `wp-content/uploads/` images (`≥500 KB`): **`147.56 MB → 34.20 MB` (`-113.36 MB`, `-76.8%`)** preserving filenames, formats, & `-WxH` thumbnail dims (Home hero `1027→197 KB`, Products hero `848→159 KB`, 3 raw AdobeStock JPEGs `9.7–11.5 MB → 286–353 KB`, `/blog/` PNGs `-77%`). Untouched originals backed up at `~/Local Sites/oceanview/uploads-originals-backup-2026-12-19/` | Media (`uploads/`) | 117 files listed in [`docs/parity/OPTIMIZED-MEDIA-2026-12-19.json`](parity/OPTIMIZED-MEDIA-2026-12-19.json) | ✅ | ✅ | ⏳ | ⏳ |

---

## 2. Planned Backlog (Not Yet Applied to Local WP)

| # | Priority | Planned Change | Layer | Target | Notes |
|---|---|---|---|---|---|
| B09 | P1 | **Large-screen, inner-page, & campaign polish (live & verified in repo `wp-mirror/` + React only — pending promotion to Local WP):** cap `.ov-hero-wrap` at `1440px` above `1480px` (aligns 1:1 with header at `1920px`/`2560px`), `/products/` hero `background-position: center 22%` (fixes forehead crop), `.ov-state-table` tighter `th`/`td` padding + header wrap (`tableClip: 0` at `1440–2560px`), `.ov-stats-inline` mobile stacked flush-left dividers, `.ov-hero-title` mobile floor `28px → 34px`, Cetera italic `h1` left padding + remove forced `<br />`, `/professionals/` `"Agent FAQ's"` → `"Agent FAQs"`, `PP Mori` `font-weight: 600 700` Semibold mapping (stops `<strong>`/`<b>` jumping to `900 Black`), plus `/national-senior-games/` & `/pickleball/` `.hero_section_v2` `<h1>` + `800` Ultrabold / `800 italic` / `400` subtitle / side-by-side CTAs | Theme + WP Admin | `oceanview-wpbakery.css` + Posts `#7074`, `#5218`, NSG, Pickleball | Verified in `wp-mirror/` (`390px–2560px`) & React (`npm run check`) on 2026-12-21 |
| B10 | P1 | **Batch 3 visual QA polish (all 4 items fixed & verified in `wp-mirror/` + React `ArticleTemplatePage.jsx` — pending promotion to Local WP):** (1) `/professional-blog/` (`page-id-6076`): hero `<h1>` `400 → 800` + featured photo `0px → 16px` corners; (2) `/disclaimers/`: replaced `www.oceanviewstg.wpengine.com` → `www.oceanviewlife.com`, updated AM Best date `Dec 11, 2024 → Feb 11, 2026`, aligned `General` heading flush with `.vc_inner` paragraphs; (3) single blog posts (`.single-blog`): `.ov-article-section` `padding: clamp(48px, 5.5vw, 72px) 0 80px` (0 bottom when ending in full-bleed CTA band), clean heading scale `H1` `clamp(34px, 4vw, 46px)` (`800`) > `H2` `clamp(26px, 2.5vw, 32px)` (`400`) > `H3/H4` `clamp(21px, 2vw, 24px)` (`400`, with `strong`/`b` forced `400`), `.wp-block-spacer` capped `36px`; synced React `ArticleTemplatePage.jsx` `h1` to `800` + `34px` mobile floor; (4) `/newsroom/`: `"News Room"` → `"Newsroom"` | Theme + WP Admin | `oceanview-wpbakery.css` + `/disclaimers/`, `/newsroom/` | All 4 items visually verified on `http://localhost:4174/` (1440px + 390px, 2026-12-21) |
| B08 | P2 | Compliance sign-off on ACF shared rates (`reviewed_date` on FIA, `valid_through`, withheld products), deactivate `bugherd/bugherd.php`, and run `oceanviewstg.wpengine.com` + `www.oceanviewstg.wpengine.com` search-replace across 25+ pages at prod cutover | WP Admin / WPE | Shared Rates ACF + Prod DB | See [`docs/PROD_CUTOVER_CHECKLIST.md`](PROD_CUTOVER_CHECKLIST.md) |

---

## 3. Promoted to Staging / Production (Archive)

| Date | What | Target | Environment | Verified |
|---|---|---|---|---|
| 2026-12-14 | Baseline sync (`45c81d7`): `oceanview-wpbakery.css` (372,582 B), `header.php` (`hide_main_nav`), `inc/shared-rates*.php` (env gate removed), `library/dist/*` | `oceanviewlife` theme | Staging (`oceanviewstg.wpengine.com`) | ✅ SHA-1 `50298a02…` matched 2026-12-18 |
