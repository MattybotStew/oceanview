# Project journal — oceanview

Shared session log for all AI agents. Newest entries at the top.

## 2026-12-23 (Vercel setup + killed rogue `#app h1` 400 rule) — Antigravity (Gemini)

**Ask:** Set up Vercel for the repo playground (`https://oceanviewwip.vercel.app/`), install Vercel CLI/skills/MCP for Antigravity, and find/kill whatever CSS rule was stopping hero `<h1>` headings from rendering at weight `800` everywhere.

**Done:**
- Updated `vite.config.js` `base` to `process.env.VERCEL ? '/' : '/oceanview/'`; switched Vercel project `oceanview_wip` from `MattybotStew/oceanview_wip` to `MattybotStew/oceanview` (`main`) and verified live render at `https://oceanviewwip.vercel.app/` (`0` errors, `0` 404s, `0` broken images).
- Completed Vercel agent setup (`vercel` CLI `68.9.0` logged in as `mattybotstew`, 9 global skills from `vercel-labs/agent-skills` in `~/.agents/skills`, `vercel` Streamable HTTP MCP merged into `~/.gemini/config/mcp_config.json`).
- **Root-caused & fixed `<h1>` weight bug:** an older Dec 9 rule in `src/styles/tokens.css` (`#app h1, #app h1 * { font-weight: 400 !important; font-style: normal !important }`, specificity `(1,0,1)`) was beating `.ov-hero-title { font-weight: 800 !important }` (`(0,1,0)`) and `.home-v2-page .ov-hero-title` (`(0,2,0)`) on **every single route** (and 20+ inner pages didn't carry `.ov-hero-title` at all).
- Replaced that rule in `src/styles/tokens.css` with `#app h1, #app h1 *, #app .ov-hero-title, #app .ov-hero-title *` at `800 normal` + `em` at `800 italic`, keeping `#app h2–h6` at `400 normal`.
- Added permanent `h1` `800` + `h1 em` `800 italic` checks to `scripts/qa-sweep.mjs` and verified `npm run check` PASSED across all **86 routes × `[1440px, 390px]`**.
- Combined the `ProfessionalPopup.jsx` footer link + compliance note into a single plain-English link: `"View all resources for licensed professionals →"` (`minHeight: 44`).

**Note:** Local WP remains untouched at `7def0dd` (Dec 19); `B09` and `B10` edits remain in-repo (`wp-mirror/` + React) only.

## 2026-12-21 (Inner-page & large-screen `1920px`/`2560px` visual QA + repo polish) — Antigravity (Gemini)

**Ask:** Visually QA the 10 remaining inner pages and check how the design feels on larger monitors (`1920px`, `2560px`), working strictly inside this repo (`wp-mirror/` + React — no changes to Local WP or WPE).

**Done:**
- Captured & visually inspected 20 screenshots (`10 pages × [1440px, 390px]`) plus 12 large-screen screenshots (`6 pages × [1920px, 2560px]`) on `http://localhost:4174/`.
- Applied & visually verified **`B09`** strictly inside this repo (`wp-mirror/`, `scripts/serve-wp-mirror.mjs`, and React `src/styles/tokens.css`, `src/components/Hero.jsx`, `src/components/PageHero.jsx`):
  - Capped `.ov-hero-wrap`/`.ov-hero-wrapper` at `1440px` above `1480px` (was `1680px`), aligning hero cards 1:1 with the `1440px` navbar on `1920px` and `2560px` monitors.
  - Set `/products/` hero `background-position: center 22%` so the portrait subject's head stays cleanly framed on wide screens.
  - Tightened `.ov-state-table` `th`/`td` padding and allowed header wrap so all 9 columns (including `CURRENT RATE FIA`) fit inside `1200px` with `0px` clipping at `1440px`, `1920px`, and `2560px`; fixed mobile stacked `.ov-stats-inline` (`49`/`2`/`7`) to align flush-left with clean horizontal top dividers.
  - Bumped mobile `.ov-hero-title` clamp floor from `28px → 34px` across `wp-mirror/` and React.
  - Removed forced `<br />` inside Cetera `<h1>` + added italic `f` swash left breathing room; fixed `/professionals/` `"Agent FAQ's"` → `"Agent FAQs"`.
  - Updated `scripts/serve-wp-mirror.mjs` to hide the localhost-only reCAPTCHA invalid-site-key badge on `http://localhost:4174/` preview.
  - Mapped `PP Mori` `font-weight: 600 700` to `PPMori-Semibold` / `SemiboldItalic` in both `src/styles/tokens.css` and `wp-mirror/` (stops `<strong>`/`<b>` jumping to `900 Black`).
  - Visually audited 10 product detail, strategy, comparison & campaign pages (`MYGA`, `CurrentRate`, `FIA`, `CapLock`, `MSCI World`, `CapLock vs Harbourview`, `Protection for What's Next`, `Alzheimer's Awareness`, `National Senior Games`, `Pickleball`); caught & fixed `/national-senior-games/` and `/pickleball/` `.hero_section_v2` missing `<h1>` (`h1Count: 0 → 1`), `800` Ultrabold + `800 italic` hero titles, `400` subtitle weight, and side-by-side desktop CTAs.
- Verified `npm run check` PASSED (`86 routes × [1440px, 390px]`) and logged `B09` in `docs/LOCAL_CHANGES_QUEUE.md`.
- **Batch 3 visual QA (Insights, Articles, Newsroom, Brochures, FAQs, Legal — 10 pages × `[1440px, 390px]` on `http://localhost:4174/`):**
  - `10/10` HTTP 200, `0` JS errors, `0` overflow, `0` broken images; `Retirement Risk Series`, `Life Events Series`, `Market Risk`, `Brochures`, `Agent FAQs`, and `Privacy Notice` clean.
  - Applied & visually verified **all 4 `B10` items** inside `wp-mirror/` + synced React `ArticleTemplatePage.jsx` (logged in `docs/LOCAL_CHANGES_QUEUE.md` & `docs/PROD_CUTOVER_CHECKLIST.md`): (1) `/professional-blog/` `page-id-6076` hero `<h1>` `400 → 800` + featured photo `0px → 16px` rounded corners; (2) `/disclaimers/` replaced `www.oceanviewstg.wpengine.com` → `www.oceanviewlife.com`, updated AM Best date `Dec 11, 2024 → Feb 11, 2026`, aligned `General` heading flush with `.vc_inner` paragraphs; (3) single blog posts `.ov-article-section` `padding: clamp(48px, 5.5vw, 72px) 0 80px` (`77px` clearance below header at `1440px`, `80px` bottom clearance), fixed inverted heading scale so `H1` (`46px`/`800`, `34px` mobile) > `H2` (`32px`/`400`, was `43.2px`) > `H3/H4` (`24px`/`400`, `strong`/`b` forced `400`), capped `.wp-block-spacer` at `36px`, and synced React `ArticleTemplatePage.jsx` `h1` to `800` + `34px` mobile floor; (4) `/newsroom/` `"News Room"` → `"Newsroom"`.

**Next:** All edits & notes remain strictly in-repo. Fix `B10` in-repo, inspect interactive chrome (mega-menus, mobile drawer, footers), or promote `B09`/`B10` to Local WP whenever Matt says; never upload to WPE.

## 2026-12-19 (Local WP 92-page Playwright QA sweep) — Antigravity (Gemini)

**Ask:** Run a full Playwright QA sweep against Local WordPress (`https://oceanview.local/`).

**Done:**
- Extracted all **92 published WP pages** (`post_type=page`) and audited every URL at `1440×900` and `390×844` via Playwright, plus inspected `logs/php/error.log`.
- Saved full prioritized findings to `docs/parity/WP-LOCAL-QA.md`.
- **Clean baseline:** `92/92` HTTP 200, `0` broken images, `0` mobile overflow at `390px`, `0` real 4xx/5xx requests (only expected local AccessiBe config 404).
- **Key findings:**
  - **P1:** Uncaught jQuery `Syntax error, unrecognized expression: #` on `/agent-portal/`, `/product-brochures/`, `/professionals/`, `/sales-tools/`; `+130px` desktop overflow on `/pickleball/` at `1440px`; `25` published pages with hardcoded `oceanviewstg.wpengine.com` links/PDFs (needs search-replace on prod cutover).
  - **P2:** Mobile `<44px` tap targets on WP (`.ov-footer-social-btn` `30×30`, footer checkbox `13×20`, `.ov-btn` `43px`, `.ov-text-link` `29px`); `11` pages with `h1 !== 1` (incl. `/blog/` `h1=0`, `/fixed-indexed-annuity-calculator/` `h1=44`); PHP 8.2 warning `$extra_class` in `tcm-vc/class/vc_products_accordion_details.php:157`.

- **Local WP fixes verified across all 92 pages (nothing uploaded to WPE staging — holding until Matt says go):**
  - **Theme (`MattybotStew/oceanview-wp-theme` @ `c39335d`):** `footer.php` (`window.snp_resp` guard → `0` JS errors across all 92 pages); `oceanview-wpbakery.css` (`overflow-x: clip` → `0` overflow at `1440px` & `390px`, dark-card badge opacity `0.55 → 0.78`, and mobile `≤767px` `≥44px` tap targets clearing **all 92 pages from `92 → 0`** — footer social icons, footer/content/Gravity Forms checkboxes, `.ov-btn`/`.ov-text-link`/`.ov-back-link`, filter/rate/MSCI tabs, `.ov-resource-card__icon-link`, Slick carousel dots via `background-clip: content-box`, `.ov-info-card__link`/`.ov-cr-card__pending a`, TrustArc banner buttons).
  - **Custom plugin (`wp-content/plugins/tcm-vc` on Local):** `vc_featured_post.php:91` (`<h1 class="ov-h2">` so `/blog/` now has `h1=1`), `vc_products_accordion_details.php:146-157` (added `'extra_class' => ''` + `esc_attr()` fixing PHP 8.2 warning).
  - **Verified:** `92/92` HTTP 200, `0` broken images, `0` JS errors, `0` overflow (`1440px` & `390px`), `0` `<44px` mobile tap targets, `/blog/` `h1=1`, and `tests/shared-rates-regression.php` PASSED.
- **Prod runbook:** wrote `docs/PROD_CUTOVER_CHECKLIST.md` listing the exact 4 Local files (`footer.php`, `oceanview-wpbakery.css`, `vc_featured_post.php`, `vc_products_accordion_details.php`), the 3 WP Admin typos, ACF rate sign-off, WPE backup + `oceanviewstg.wpengine.com` search-replace, post-cutover smoke tests, and rollback.
- **Visual frontend inspection + exact Local WP static mirror (`wp-mirror/`):**
  - Visually inspected 10 core Local WP pages at `1440px` & `390px` (noted P1 polish items: Home `<h1>` still `w800` italic, dark-hero eyebrow `#2494C1` contrast, `/rates/` `"Editorial New"` font typo, mobile `/products/` sticky bar over footer, plus `/blog/` 11.7 MB PNGs & double-modal `PROFESSIONALS` flow cookie `snp_snppopup-welcome2221=1`).
  - Built repeatable `scripts/sync-wp-mirror.mjs` (`npm run mirror:sync`) and `scripts/serve-wp-mirror.mjs` (`npm run mirror:serve` → `http://localhost:4174/` + `/_directory.html`), syncing **192/192 published Local WP URLs** (`92` pages, `63` blog, `10` pro-blog, `23` press releases, `4` training videos) + 948 local assets + theme fonts/images + `gravityforms/assets/js/dist/` into gitignored `wp-mirror/` (`388 MB`, ~15s sync). Verified 13 core mirror routes in Playwright (`13/13` HTTP 200, `0` broken images, `0` overflow).
  - Created `docs/LOCAL_CHANGES_QUEUE.md` (and wired it into `AGENTS.md` rules + doc map) as the single living promotion tracker for all Local theme, `tcm-vc` plugin, and WP Admin edits (`Local → Mirror → Staging → Prod`), pre-loaded with `#01–#04` ready on Local and `B01–B08` planned backlog.
- **`B01–B05` prototyped & verified in `wp-mirror/` (`http://localhost:4174/`) ONLY (Local WP left untouched):**
  - Per Matt's direction to explore strictly in the new static clone first, kept `~/Local Sites/oceanview/` clean (`c39335d`) and applied `B01–B05` directly inside `wp-mirror/` (`oceanview-wpbakery.css`, `products/index.html`, and all `192` HTML pages' header popup).
  - Verified live on `http://localhost:4174/` via Playwright (`0` JS errors, `0` overflow, visual screenshots inspected):
    - `B01`: Header `PROFESSIONALS` popup keeps 2 links (`Agent Portal`, `Sales Tools`) + `View all professional resources ›` + `"For licensed financial professionals only."`, `44×44` close btn, clean card hover border + chevron nudge; clicking through sets `snp_snppopup-welcome2221=1` and skips Ninja Popup `#2221`, while direct incognito visits to `/professionals/` still fire `#2221`.
    - `B02`: Home `/` (`w400`, upright) & `/lpl-landing-page/` (upright) match Dec 8 standard.
    - `B03`: Dark-hero / navy / CTA-banner eyebrows render `#70BABF` (`rgb(112, 186, 191)`).
    - `B04`: `/rates/` `<h1>` renders loaded `PP Editorial New` (`w400`) + `"Editorial New"` font alias added.
    - `B05`: Mobile `/products/` (`390×844`) shows both category pills side-by-side (`175×44`, unclipped) and slides `.ov-prd-nav` away (`.is-past`) once scrolled past the catalog so the footer is unobstructed.
  - Updated `docs/LOCAL_CHANGES_QUEUE.md` Section 2 (`Mirror ✅ / Local WP ⏳ / Staging ⏳ / Prod ⏳`).
- **Local WP font-weight & `@font-face` audit + fixes verified live on `https://oceanview.local/`:**
  - Audited 17 core pages on `https://oceanview.local/` and fixed `oceanviewlife/oceanview-wpbakery.css` (committed & pushed to private `MattybotStew/oceanview-wp-theme`, and mirrored into `wp-mirror/` without overwriting `B01`/`B03`/`B05`):
    - Declared all 14 bundled `.otf` files (`PP Editorial New` 200/400/800 + `PP Mori` 200/400/600/900 normal & italic) + `"Editorial New"` `@font-face` alias + `#content .ov-h1..h3` `--ov-ff-display` (cleared Times New Roman fallback on `/rates/`, `/contact-us/`, `/compliance-corner/`).
    - Aligned Home (`/`), Compliance Corner (`page-id-1951`), Renewal Rates (`page-id-6728`), and MYGA Comparison (`.ov-myga-hero`) `800` heading overrides to `400`, removed Home/LPL/Cetera hero heading italics, and changed `td.ov-cr-rate` (`600 → 400`, eliminating faux-bold on `PP Editorial New`). Kept intentional `800` stat numbers & product category pill labels matching React.
  - Re-audited all 17 live pages on `https://oceanview.local/`: every `h1`/`h2` now computes as `PP Editorial New 400 normal`. Promoted `#05` (`B02` + `B04`) into Section 1 of `docs/LOCAL_CHANGES_QUEUE.md`.
- **Promoted `B01`, `B03`, `B05` into Local WP & re-synced `wp-mirror/` (all 8 items `#01–#08` ready on Local):**
  - Applied `B01` (`header.php`, `oceanview-wpbakery.css`), `B03` (`oceanview-wpbakery.css`), and `B05` (`oceanview-wpbakery.css`, `tcm-vc/class/vc_prd_scrollspy_nav.php`) to Local WP, PHP-linted clean, verified live on `https://oceanview.local/` (`0` JS errors, `B01` both paths verified, `#70BABF` dark eyebrows, mobile `/products/` pills `175×44` + `.is-past` footer clear).
  - Committed & pushed private `MattybotStew/oceanview-wp-theme` (`0f21f8f`), ran `npm run mirror:sync` (`192/192` pages rebuilt from Local WP), and promoted `#06–#08` into Section 1 of `docs/LOCAL_CHANGES_QUEUE.md` (6 files listed for SFTP when Matt says go).
- **Completed `B06` (4 copy typos) & `B07` Phase 1 (`header.php` perf cleanup + media/plugin audit):**
  - Fixed all 4 copy typos on Local WP via `wp_update_post` (`#7502` `"4 Articles"`, `#61` `"Annual"`, `#7580` `"Credits are calculated"`, `#6158` `"2, 3, 4, 5, 6, 7"`) and verified live.
  - Audited active plugins & `<head>` assets: removed duplicate render-blocking Font Awesome 5.15.4 (`functions.php:215` loads 6.7.2) + unused GSAP 3.12.5 & ScrollTrigger (`0` uses across 192 pages) from `header.php` (`6aafbde`), confirmed reCAPTCHA v3 is already `defer`'d for footer Gravity Form, added BugHerd (`bugherd/bugherd.php`) prod deactivation to `docs/PROD_CUTOVER_CHECKLIST.md`, and catalogued the oversized `wp-content/uploads/` media (`9.4–11 MB` AdobeStock JPEGs + `1.5–4.3 MB` `/blog/` PNGs) for Matt's sign-off before compressing.
  - Re-synced `wp-mirror/` (`192/192` pages) and updated `docs/LOCAL_CHANGES_QUEUE.md` (`#01–#10`).
- **Completed `B07` Phase 2 (Local WP media optimization — `-113.36 MB`, `-76.8%`):**
  - Backed up untouched originals to `~/Local Sites/oceanview/uploads-originals-backup-2026-12-19/` (outside `app/public/`) and compressed **117/121** referenced upload images `≥500 KB` from **`147.56 MB → 34.20 MB`** while preserving exact filenames, formats, and WordPress `-WxH` thumbnail dimensions (Home hero `1027→197 KB`, Products hero `848→159 KB`, 3 AdobeStock JPEGs `9.7–11.5 MB → 286–353 KB`, `/blog/` 17-image payload `~12 MB → 2.76 MB`).
  - Saved exact 117-file manifest to `docs/parity/OPTIMIZED-MEDIA-2026-12-19.json`, visually verified crispness via Playwright screenshots on `https://oceanview.local/`, re-synced `wp-mirror/` (`192/192`), and logged `#11` in `docs/LOCAL_CHANGES_QUEUE.md`.
- **Full dual-site regression QA PASSED + React parity sync:**
  - Re-ran full 92-page × `[1440px, 390px]` Playwright QA sweep on `https://oceanview.local/`: `0` JS errors, `0` broken images, `0` horizontal overflow, `0` PHP notices, `0` `<44px` mobile tap targets.
  - Synced React prototype (`src/components/ProfessionalPopup.jsx` to 2 links + compliance note + card border hover + `44×44` close btn; `src/components/RatesPage.jsx` rate cells `600 → 400`) and verified `npm run check` PASSED (`86 routes × [1440px, 390px]`, `0` errors/overflow/broken images/a11y/tap issues).
- **Sitewide Hero `<h1>` Ultrabold `800` + `800 italic` accent standard (Matt decision 2026-12-19):**
  - Audited live WPE Staging (`oceanviewstg.wpengine.com`) and confirmed mixed hero weights (`800` on Home & Compliance Corner vs `400` on inner pages). Per Matt's explicit call (**Option B — `800` Ultrabold** for hero headings), standardized all hero `<h1>` headings sitewide to `PP Editorial New` `800` Ultrabold + `800 italic` on hero `<em>` accents (keeping section `<h2>`/`<h3>` and `td.ov-cr-rate` at clean `400`).
  - Verified live across all 15 core pages on `https://oceanview.local/` (including LPL & Cetera `h1.ov-h2`), pushed `7def0dd` to private `MattybotStew/oceanview-wp-theme`, re-synced `wp-mirror/` (`192/192`), synced React (`Hero.jsx`, `PageHero.jsx`, `RatesPage.jsx`, `tokens.css`), and updated `AGENTS.md`, `LOCAL_CHANGES_QUEUE.md`, and `PROD_CUTOVER_CHECKLIST.md`.

**Next:** Ready for Matt's explicit go-ahead to upload `#01–#11` to WPE Staging (6 SFTP code files @ `7def0dd` + optional 117 optimized media uploads + 4 WP Admin typos) and compliance ACF rate review (`B08`). Holding all WPE staging/prod uploads until Matt explicitly says go.

## 2026-12-18 (Repo & Local status review + working tree cleanup) — Antigravity (Gemini)

**Ask:** Review status of repo and Local WordPress (`oceanview.local`), then clean up and commit the repo working tree.

**Done:**
- Reviewed repo (`homepage-ambest-disclosure`, 63 commits ahead of `origin/main`) and Local WP (`~/Local Sites/oceanview/`, live on `https://oceanview.local/`, with Dec 9–14 theme updates to `header.php` `hide_main_nav`, `inc/shared-rates*.php` gate removal, and 372KB `oceanview-wpbakery.css`).
- Untracked 3 accidentally-committed boilerplate subdirectory `AGENTS.md` files (`docs/parity/AGENTS.md`, `public/assets/local/AGENTS.md`, `src/data/localPages/AGENTS.md`) and added `**/AGENTS.md` + `!/AGENTS.md` to `.gitignore` because a local macOS/opencode watcher immediately regenerates subdirectory template `AGENTS.md` files under `~/Developer`. Root `AGENTS.md` remains tracked.
- Committed the callout-box border tweaks (`ProductDetailPage.jsx`, `ProtectionForWhatsNextPage.jsx`), refreshed `docs/parity/content-1440.json`, `docs/Oceanview LPL Landing Page LevelCap addition red copy.docx`, and updated Local WP path (`~/Local Sites/ocean/` → `~/Local Sites/oceanview/`) in `AGENTS.md`, `LOCAL_OCEAN_WP_PLAN.md`, and `docs/LOCAL_OCEAN_WP_PLAN.md`.
- Pushed `homepage-ambest-disclosure`, fast-forwarded `main`, and merged `homepage-ambest-disclosure` into `main`.
- Audited Local WP theme diff vs live WPE staging: confirmed `oceanview-wpbakery.css` (372,582 bytes, SHA-1 `50298a02…`), `header.php` (`hide_main_nav`), and compiled `library/dist/` assets are already in sync between Local and staging — no SFTP push needed.
- Repo hygiene: configured global git author (`Matthew Stewart <220251022+MattybotStew@users.noreply.github.com>`), deleted merged `homepage-ambest-disclosure` branch locally & on `origin`, and updated `AGENTS.md` staging status from Oct 21 (295KB) to verified Dec 14/18 (372KB).
- Initialized Git (`main`, baseline commit `45c81d7`, 431 files) with `.gitignore` (`.DS_Store`, `.config.codekit3`, `.env*`, `**/AGENTS.md`) inside `~/Local Sites/oceanview/app/public/wp-content/themes/oceanviewlife/` and pushed to new **private** GitHub repo `MattybotStew/oceanview-wp-theme`.
- **Mobile `<44px` tap-target sweep (86 routes → 0 failing):**
  - `src/styles/tokens.css` (`@media (max-width: 767px)`): expanded touch targets to `≥44×44px` for `.ov-text-link`, `.ov-touch-target`, `.msci-tab-nav a`, `.strategy-page a`, text inputs/selects, and `<input type="checkbox">` (44×44 transparent hitbox preserving the 20×20 visual box); stacked `.ds-page`/`.ds-sidebar` on mobile so `#design` form fields aren't squeezed to 30px.
  - Component wiring: `ClientResourcesPage.jsx` (`Download PDF` + 25 Service Form pills), `MsciWorldPage.jsx` (44×44 transparent wrappers around 11×11 carousel dots on mobile), `RatesPage.jsx` (`RateSheetLink`), `ContactPage.jsx` (department phone/email links), `AlzheimersAwarenessPage.jsx` (resource org & helpline links), `ProductTabExamplesPage.jsx` (5 jump pills), `DesignPage.jsx` (`.ds-page`/`.ds-sidebar`/`.ds-content` + link samples).
  - Updated `docs/parity/QA-SWEEP.md` (`390px` failing routes: `86 → 0`).
- **Local WP `shared-rates-regression.php` + ACF schedule audit:**
  - Ran `tests/shared-rates-regression.php` against `oceanview.local` via Local's PHP 8.2.29 (`memory_limit=512M` + site `mysqld.sock`): **all assertions + live atomic-save test passed**.
  - Audited all 8 `ov_rates_products()` × `general`/`ca`: 5 core products configured (`harbourview-myga`, `sky-harbourview-myga`, `harbourview-fia`, `caplock-fia` eff `2026-11-20`; `currentrate-myga` eff `2026-12-07`); `levelcap-fia`, `horizon-myga`, `topsider-fia` cleanly fail closed (`rate_acf_missing`). Pre-prod metadata flags: `valid_through` is blank on all 10 configured schedules; `reviewed_date` is blank on `harbourview-fia` and `caplock-fia`.
- **React bundle code-splitting (`Page.jsx`, `src/data/localPages/index.js`, `MsciWorldPage.jsx`, `ArticleTemplatePage.jsx`):**
  - Converted all non-home routes + `ComparisonPage`/`comparisons.js` + 18 local-WP JSON pages to `React.lazy` + `Suspense` (keeping `HomeV2Page`, `Header`, `Footer`, `BackToTop` eager).
  - Replaced `import * as Icons from 'lucide-react'` in `ArticleTemplatePage.jsx` with the 9 used icons (`BarChart2`, `Briefcase`, `Clock`, `DollarSign`, `Download`, `Gift`, `Percent`, `ShieldCheck`, `TrendingDown`).
  - Result: main chunk `index-*.js` dropped **89%** (`2,218 kB` → `244.5 kB`, gzip `482.6 kB` → `73.5 kB`); `ArticleTemplatePage` dropped **98.4%** (`931.6 kB` → `14.9 kB`); **0 Vite chunk-size warnings**.
- **Polish & CI gate:**
  - Fixed dark-card rate-badge contrast (`#374151 → rgba(242,252,255,0.78)`) and `"Anual"` → `"Annual"` in `ProductsPage.jsx`, `"4 Artices"` → `"4 Articles"` in `InsightsPage.jsx`, and `"credits are calculated"` → `"Credits are calculated"` in `FIAOverviewPage.jsx`.
  - Added `pull_request` trigger to `.github/workflows/deploy.yml` (deploy job guarded with `github.event_name != 'pull_request'`) so PRs run `npm ci && npm run build` automatically before merge.
  - Identified exact Local WP published post IDs containing the matching typos/staging links (`#7502` `/insights/`, `#61` `/products/`, `#7580` `/fia-overview/`, plus 10+ pages still referencing `oceanviewstg.wpengine.com`).
- **A11y landmark/label sweep + permanent `npm run qa` gate:**
  - Fixed all 7 routes flagged across the 86-route landmark/heading/label audit: added `aria-label` on search inputs (`ClientResourcesPage.jsx`, `NewsroomPage.jsx`, `StateApprovalPage.jsx`), wired `htmlFor`/`id` across `ContactForm.jsx` selects/inputs/textarea and `DesignPage.jsx` form samples, switched `LeadershipPage.jsx`, `NavDropdownsPage.jsx`, and `DesignPage.jsx` roots to `<main>`, and replaced `DesignPage.jsx`'s specimen `<h1>` with a styled `<div>` so every route has exactly 1 `<h1>` and 1 `<main>`.
  - Checked in `scripts/qa-sweep.mjs` wired to `npm run qa` and `npm run check` (`npm run build && npm run qa`).

**Verified:** `npm run check` (`npm run build` in `2.09s` + `npm run qa` in `10s`): **86 routes × `[1440px, 390px]` PASSED** — `0` errors, `0` overflow, `0` broken images, `0` landmark/label issues, `0` `<44px` mobile targets.

**Loose ends:**
- Before staging → prod WP cutover: fix matching typos on WP pages (`#7502`, `#61`, `#7580`), confirm `oceanviewstg.wpengine.com` URL search-replace on prod migration, confirm `reviewed_date` (FIA) / `valid_through` in ACF, and confirm client wording on `#fia-overview` (`"three products"` vs `"TWO FIA PRODUCTS"`).

## 2026-12-09 (Figma `OceanView Master`: Row 3 Audiences & Professionals + Row 4 Utility & Legal — 15 pages × 1440/1024/390) — Antigravity (Gemini)

**Ask:** Build the remaining two main sections in `OceanView Master` (`YWbg8kcKxOgiI0BetMlCyq`, `Design` page `1:588`): **Row 3 — Audiences & Financial Professionals** (10 pages) and **Row 4 — Utility & Legal** (5 pages).

**Done (Figma only):**
- **Uploaded 32 real local photographs** (Individuals, Sales Tools banner + 16 brochure cover thumbs, Agent Portal, Agent FAQs, Renewal Rates, Compliance Corner, Cetera, LPL, FAQ) converted to compact JPEGs and uploaded via `figma.createImage`.
- **`Design` page (`1:588`) Row 3 (`y = 37,000`, `x = 0 → 34,340`, `200px` gaps) — 30 responsive artboards:**
  - `Individuals` (`33:34377`, `33:34924`, `33:35447`) — photo hero, 3-col trust strip, 4 product cards, 4 live rate tables, navy pillars, Looking for More, What Next, inline Stay Informed + dark footer signup.
  - `Financial Professionals` (`33:37960`, `33:38673`, `33:39364`) — centered hero, 6 quick-access pills, 5 live rate tables, Fixed/Indexed product grids, 2 comparison cards, 5 client-need rows, navy tools band, 5-step conversation framework, Why Oceanview split, Ready-to-Work cards, CTA banner, 2-col disclosures.
  - `Sales Tools` (`33:40006`, `33:40253`, `33:40476`) — hero + banner image + 16 brochure cards with real local preview thumbnails (`01.jpg`–`16.jpg`).
  - `Agent Portal` (`33:40707`, `33:40870`, `33:41009`) — photo hero + elevated sign-in card + 3 feature cards.
  - `Agent FAQs` (`33:41150`, `33:41413`, `33:41652`) — photo hero + 10 category accordions (first category/item expanded) + 3 contact cards + CTA.
  - `State Approval` (`33:41893`, `33:43109`, `33:44093`) — centered hero, navy summary strip (`49 / 2 / 7`), search/filter controls, full 51-row (50 states + DC) approval matrix with Available / CA Disclosures / Not Available badges, CTA.
  - `Renewal Rates` (`33:44765`, `33:45015`, `33:45241`) — photo hero, `98.2%` / `10.8%` stats + context box, 3-step navy process, Shows vs. Doesn't Show cards, 4 advisor checklist questions, Rates That Keep Pace resource split, CTA.
  - `Compliance Corner` (`33:45471`, `33:45719`, `33:45943`) — photo hero, 3 intro cards, 9 downloadable issue cards across Volume 1 (6) and Volume 2 (3), CTA.
  - `Cetera` (`33:46175`, `33:46555`, `33:46911`) & `LPL` (`33:47273`, `33:47661`, `33:48025`) — shared `PartnerMicrosite` architecture: utility bar, compact split hero, LPL LevelCap launch band, 3 withheld rate-sheet cards (no invented numbers), 3 alternating navy product stories, featured resources + 3-col doc lists, AM Best proof card, NFG/Cetera or Simplicity support panels, dark CTA + compliance disclosures, Footer WITHOUT signup.
- **`Design` page (`1:588`) Row 4 (`y = 54,500`, `x = 0 → 17,070`, `200px` gaps) — 15 responsive artboards** cleanly 2,061px below Row 3's tallest frame (`Financial Professionals — 390`, `h = 15,439`):
  - `FAQ` (`34:48395`, `34:48569`, `34:48719`)
  - `Disclaimers` (`34:48869`, `34:49046`, `34:49199`)
  - `Privacy Notice` (`34:49352`, `34:49552`, `34:49728`)
  - `Terms of Use` (`34:49904`, `34:50140`, `34:50352`)
  - `Accessibility` (`34:50564`, `34:50772`, `34:50956`)

**Verified:** Automated structural audit across all 45 artboards caught 9 wrapping text-link overflows on `1024/390` frames (`Financial Professionals`, `Cetera`, `LPL`); fixed all 9 to `HEIGHT` auto-resize + `FILL` width and re-audited to `0` remaining issues. Visually verified 10 exported PNG screenshots via Figma Desktop MCP (`Individuals`, `Financial Professionals`, `Sales Tools`, `State Approval`, `Renewal Rates`, `Cetera 1440 & 390`, `LPL`, `FAQ`, `Disclaimers`).

**Canvas total (`Design` page `1:588`):** **146 responsive artboards** across 4 clean rows (Row 1: Core, Products & Client Resources; Row 2: Insights, Blogs, Campaigns & Articles; Row 3: Audiences, Professionals & Partner Microsites; Row 4: Utility & Legal).

## 2026-12-09 (Figma `OceanView Master`: Row 2 — Insights, Blogs, Campaigns & Article Templates — 12 pages × 1440/1024/390) — Antigravity (Gemini)

**Ask:** Build the **Insights** section in `OceanView Master` (`YWbg8kcKxOgiI0BetMlCyq`, `Design` page `1:588`) on a new row below all existing Row 1 screens.

**Done (Figma only):**
- **Components page → `Insights` section (`30:25626`, `y = 18,400`):** created 4 reusable variable-bound components:
  - `Insights / Category Filter Pill` (`30:25631`, `State=Default/Active`)
  - `Insights / Article Card` (`30:25651`, `Media=With Image / Text Only`)
  - `Insights / Stat Card` (`30:25652`)
  - `Insights / Resource Org Card` (`30:25655`)
- **Uploaded 36 real local photographs** (all Insights cards, Retirement Risk, Life Events, Blog, Professional Blog, Protection for What's Next, National Senior Games, Pickleball, Alzheimer's Awareness, and Article photos) via `figma.createImage`.
- **`Design` page (`1:588`) Row 2 (`y = 23,500`, `x = 0 → 41,248`, `200px` gaps) — 36 responsive artboards** cleanly 1,705px below Row 1's tallest frame (`21,795px`):
  - `Insights` (`31:25659`, `31:25915`, `31:26150`)
  - `Retirement Risk` (`31:26388`, `31:26654`, `31:26896`)
  - `Life Events` (`31:27140`, `31:27421`, `31:27678`)
  - `Blog` (`31:27937`, `31:28230`, `31:28501`)
  - `Professional Blog` (`31:28778`, `31:28994`, `31:29187`)
  - `Protection for What's Next` (`31:29383`, `31:29718`, `31:30029`)
  - `National Senior Games` (`31:30340`, `31:30554`, `31:30744`) — inline email form, suppresses duplicate dark footer signup
  - `Pickleball` (`31:30934`, `31:31149`, `31:31340`)
  - `Alzheimer's Awareness` (`31:31531`, `31:31873`, `31:32192`) — inline email form, suppresses duplicate dark footer signup
  - `RRS — Market Risk` (`31:32521`, `31:32757`, `31:32969`)
  - `LES — Approaching Retirement` (`31:33181`, `31:33421`, `31:33637`)
  - `Blog Article` (`31:33853`, `31:34029`, `31:34181`)

**Verified:** Automated structural audit across all 36 Row 2 artboards returned `0` issues (`0` fixed `100px` frames, `0` narrow text wraps, `0` clipped overflows). Visually inspected exported PNGs of `Insights`, `Retirement Risk`, `Blog`, `Protection for What's Next`, `National Senior Games`, and `Blog Article` at `1440px`.

**Next:** **Audiences & Financial Professionals** (`Individuals`, `Financial Professionals`, `Sales Tools`, `Agent Portal`, `Agent FAQs`, `State Approval`, `Renewal Rates`, `Compliance Corner`, `Cetera`, `LPL`) + **Utility / Legal** (`FAQ`, `Disclaimers`, `Privacy Notice`, `Terms of Use`, `Accessibility`).

## 2026-12-09 (Figma `OceanView Master`: Client Resources section — 7 pages × 1440/1024/390) — Antigravity (Gemini)

**Ask:** Build the next top-level nav section (**Client Resources**) in `OceanView Master` (`YWbg8kcKxOgiI0BetMlCyq`, `Design` page `1:588`).

**Done (Figma only):**
- **Components page → `Client Resources` section (`23:15386`, `y = 16,200`):** created 7 reusable variable-bound components (`PP Editorial New` Regular/Italic + `PP Mori` Regular/Semibold):
  - `Resource / Section Tab` (`23:15391`, `State=Default/Active`)
  - `Resource / Service Pill` (`23:15392`)
  - `Rates / Jump Pill` (`23:15394`)
  - `Resource / Brochure Card` (`23:15420`, `Style=White/Tint/Dark`)
  - `Resource / Highlight Card` (`23:15421`)
  - `Resource / Glossary Item` (`23:15426`)
  - `Contact / Department Card` (`23:15429`)
- **Uploaded 3 real hero photos** via `figma.createImage` (`hero-two-women-contract.webp`, `harbourview-fia-hero.jpeg`, `pwn-advisor-conversation.jpg`, converted to JPEG).
- **`Design` page (`1:588`) — 21 responsive artboards** placed right after `FIA Overview — 390` (`x = 50,844 → 74,822`, `200px` gaps):
  - `Client Resources` (`1440`: `24:15439`, `1024`: `24:15907`, `390`: `24:16351`)
  - `Rates` (`1440`: `24:16800`, `1024`: `24:17243`, `390`: `24:17662`)
  - `Brochures` (`1440`: `24:18081`, `1024`: `24:18298`, `390`: `24:18491`)
  - `Contact` (`1440`: `24:18683`, `1024`: `24:18898`, `390`: `24:19089`)
  - `How Oceanview MYGAs Compare` (`1440`: `24:19280`, `1024`: `24:19595`, `390`: `24:19886`)
  - `Harbourview vs CurrentRate MYGA` (`1440`: `24:20174`, `1024`: `26:23164`, `390`: `26:23668`)
  - `CapLock vs Harbourview FIA` (`1440`: `26:24173`, `1024`: `26:24673`, `390`: `26:25149`)

**Verified:** Structural audit across all 21 frames passed (`0` fixed `100px` frames, `0` narrow-wrapped text blocks). Visual review of exported PNGs (`Client Resources`, `Rates`, `Brochures`, `Contact 1440 & 390`, `How Oceanview MYGAs Compare`, `CapLock vs Harbourview FIA`) caught fixed height on `Contact / Department Card` clipping the email link — fixed all 7 card components to `primaryAxisSizingMode = "AUTO"` and re-verified `Contact 1440 & 390`.

**Next:** **Insights** section (`Insights` hub, `Retirement Risk` + 4 articles, `Life Events` + 4 articles, `Blog`, `Professional Blog`, plus campaign landings `Protection for What's Next`, `National Senior Games`, `Alzheimer's Awareness`).

## 2026-12-09 (Figma `OceanView Master`: Fix 100px-wide `Section Head` frames across all product detail pages) — Antigravity (Gemini)

**Ask:** Fix `21:6544` (`Section Head`) being too skinny across all product detail frames in `OceanView Master` (`YWbg8kcKxOgiI0BetMlCyq`, `Design` page `1:588`).

**Done (Figma only):**
- **Root cause:** Every `Section Head` auto-layout frame on the 5 product detail pages had been left at `layoutSizingHorizontal = "FIXED"` (`width = 100px`) with `clipsContent = true`, squeezing H2 headings and subtitles into a 100px vertical column and clipping eyebrows.
- **Fix:** Set `layoutSizingHorizontal = "FILL"` and `clipsContent = false` on all **261 `Section Head` frames** across all 15 product detail artboards (`1440 / 1024 / 390` for `Harbourview MYGA`, `CurrentRate MYGA`, `Sky Harbourview MYGA`, `Harbourview FIA`, `CapLock FIA`), restoring full column width (`904px` / `724px` / `358px`):
  - `Harbourview MYGA`: `1440` `18,403 → 11,448`, `1024` `18,872 → 12,017`, `390` `23,090 → 17,919` (19 fixed each)
  - `CurrentRate MYGA`: `1440` `19,740 → 11,783`, `1024` `20,306 → 12,449`, `390` `24,254 → 18,351` (16 fixed each)
  - `Sky Harbourview MYGA`: `1440` `20,407 → 12,657`, `1024` `21,004 → 13,391`, `390` `25,372 → 19,696` (19 fixed each)
  - `Harbourview FIA`: `1440` `26,162 → 14,169`, `1024` `26,630 → 14,837`, `390` `30,930 → 21,795` (19 fixed each)
  - `CapLock FIA`: `1440` `14,426 → 10,077`, `1024` `14,906 → 10,632`, `390` `18,714 → 15,567` (14 fixed each)
- **Bonus catch:** Fixed 1 slightly overflowing eyebrow (`21:15162`, `363px` in `358px` column) on `FIA Overview — 390` by setting `FILL` + wrapping text.

**Verified:** Post-fix structural audit across all 18 product frames reports `0` remaining `FIXED 100px` frames, `0` narrow-wrapped text anomalies, and `0` clipped overflows. Visually inspected exported screenshots of `Harbourview MYGA — 1440` (`21:6543`), `Harbourview MYGA — 390` (`21:7530`), and `Harbourview FIA — 1440` (`21:11364`).

## 2026-12-09 (Figma `OceanView Master`: Product section — 6 pages × 1440/1024/390) — Antigravity (Gemini)

**Ask:** Finish the Product section pages in `OceanView Master` (`YWbg8kcKxOgiI0BetMlCyq`, `Design` page `1:588`) using Figma Desktop Bridge (`PP Editorial New` & `PP Mori`).

**Done (Figma + 1-line repo cleanup):**
- **Components page → `Product Detail` section (`y = 14,000`):** created 7 reusable component sets/components bound to existing `OceanView Master` color variables:
  - `Product / Stat Cell` (`21:4891`, `Size=Desktop/Mobile`)
  - `Product / Sidebar Nav Item` (`21:4896`, `State=Default/Active`)
  - `Product / Term Row` (`21:4903`, `First=Yes/No`)
  - `Product / Definition Item` (`21:4904`)
  - `Product / Resource Row` (`21:4907`)
  - `Product / Rate Tab` (`21:4916`, `State=Default/Active`)
  - `Product / Strategy Row` (`21:4917`)
- **Existing component polish:** updated `CTA / Banner` (`6:4488` Desktop, `6:4497` Tablet) left copy frame to `layoutSizingHorizontal = "FILL"` so long product CTA button labels (e.g., `"View Current Harbourview MYGA Rates"`) stay cleanly inside the card bounds.
- **`Design` page (`1:588`) — 18 responsive artboards** placed right after `Products — 390` (`x = 30,120 → 50,644`, `200px` gaps), using instances of `Navigation / Header`, `CTA / Banner`, `Footer / Signup`, `Footer`, and the new `Product Detail` components plus real hero photography uploaded via `figma.createImage`:
  - `Harbourview MYGA` (`1440`: `21:6439`, `1024`: `21:6970`, `390`: `21:7477`)
  - `CurrentRate MYGA` (`1440`: `21:7957`, `1024`: `21:8504`, `390`: `21:9027`)
  - `Sky Harbourview MYGA` (`1440`: `21:9527`, `1024`: `21:10102`, `390`: `21:10653`)
  - `Harbourview FIA` (`1440`: `21:11177`, `1024`: `21:11879`, `390`: `21:12557`)
  - `CapLock FIA` (`1440`: `21:13208`, `1024`: `21:13735`, `390`: `21:14238`)
  - `FIA Overview` (`1440`: `21:14722`, `1024`: `21:14935`, `390`: `21:15124`)
- **Repo cleanup:** removed leaked raw HTML string `"id=\"pdt-important-information\" style=\"scroll-margin-top:140px;\">"` from `src/components/HarbourviewMYGAPage.jsx` `importantInfo`.

**Verified:** Exported and visually inspected PNGs of `Harbourview MYGA — 390` hero (stacked buttons, no clip), `Harbourview MYGA — 1440` CTA banner (clean bounds), `Harbourview FIA — 1440` hero, and full `FIA Overview — 1440`.

**Next:** Optional unlisted/secondary product pages (`Horizon MYGA`, `LevelCap FIA`, `Topsider FIA`, `S&P 500` / `Nasdaq-100` / `Russell 2000` / `MSCI World` strategy pages, and comparison pages) or move on to Client Resources / Insights / Contact sections on `Design`.

## 2026-12-09 (Remaining parity sweep: items 1–9 across 23 routes, 1440 / 390) — Antigravity (Gemini)

**Ask:** Complete all 9 actionable remaining repo-to-local parity fixes (`#sales-tools`, `#professionals`, `#individuals`, `#life-events` + 4 LES + 4 RRS articles, `#brochures`, `#renewal-rates`, `#compliance-corner`, 8 minor pages, `#products` 390px polish, and shared `Footer`).

**Done:**
- **Assets imported (2 local WP images):** `public/assets/local/renewal-rates/{renewal-hero.png,renewal-resource.png}`. (Verified all 17 `fia-sales-tools` assets were already present in `public/assets/local/fia-sales-tools/`.)
- **`SalesToolsPage.jsx`:** matched `69px` H1 and removed extra bottom `CTABanner` (`H: 5729→5386`).
- **`ProfessionalsPage.jsx` & `IndividualsPage.jsx`:** matched H1 (`62px` / `57.6px` via `.ind-hero-match`), H2 (`43.2px`), H3 (`20px`/`22px`/`24px`), `Important Information` H2 (`32px`), and synced local rate-table disclaimers/term labels. Verified local `/individuals/` retains the footer signup.
- **`LifeEventsPage.jsx`, `ArticleTemplatePage.jsx`, `LES*Page.jsx`:** matched `57.6px` H1, `43.2px` H2, `20px` card H3 across Life Events + all 8 LES/RRS articles; synced compliance-updated Life Events copy and added local's `Important Information` disclosure section under Life Events articles.
- **`BrochuresPage.jsx`:** consolidated to local's 2 brochure bands (`Fixed Annuities` 3 cards + `Fixed Indexed Annuities` 2 cards), removing Horizon/Topsider placeholders & middle Flexibility band, and matched `57.6px` H1 / `43.2px` H2 / subtitle (`H: 3894→3276`).
- **`RenewalRatesPage.jsx`:** wired local hero + resource preview photos, matched `57.6px` H1 / `43.2px` H2, merged `What It Shows` paragraph, and added local's cap-rate context disclosure.
- **`ComplianceCornerPage.jsx` & `src/data/complianceCorner.js`:** matched `440px` hero height (`.cc-hero-match`), `64px` H1, and 9 issues across 2 volumes (`H: 4029→3461` vs local `3539`).
- **Minor pages (`LegalPage.jsx`, `StateApprovalPage.jsx`, `AgentFAQsPage.jsx`, `AgentPortalPage.jsx`, `FAQPage.jsx`, `CompanyPage.jsx`, `tokens.css`):** matched desktop H1 sizes (`57.6px` / `63px`) and `x=140` / centered alignment via `.inner-hero-match` and `.about-hero-match`.
- **`ProductsPage.jsx` (390px) & `Footer.jsx`:** matched `#products` CTA banner H2 (`clamp(30px,3vw,43.2px)`) and `≤600px` card/CTA spacing; updated `Footer` `Join Our Email List` heading to `clamp(28px,3vw,43.2px)` weight 400 and `linkList`/`linkItem` to `37.6px` link step (`ftH: 935→980` at 1440px).

**Verified:** `npm run build` passes with **0 warnings**; Playwright sweep across all 23 routes at **1440px & 390px** (46 checks): `0` failures, `0` horizontal overflow, `0` broken images.

**Remaining (decision/compliance-held only):** `#privacy` (Sep 2026 notice), `#disclaimers` (client cleanup), withheld numeric rate tables, and local WP verbatim typos (`"4 Artices"`, `"Anual"`, dark-card badge contrast, `#fia-overview` `"three products"` / lowercase card 1).

## 2026-12-09 (Insights, Client Resources, Blogs, Contact & loose ends vs local WP, 1440 / 390) — Antigravity (Gemini)

**Ask:** Complete all three remaining repo-to-local parity batches (`#insights`, `#client-resources`, `#blog`, `#professional-blog`, `#contact`, `#retirement-risk`, `#harbourview-fia`, `#board`, `#newsroom`).

**Done:**
- **Assets imported (17 local WP photos):**
  - `public/assets/local/insights/` (10 photos: featured hiking couple + all 9 insight cards).
  - `public/assets/local/professional-blog/` (6 photos: CD Maturity + 5 advisor posts).
  - `public/assets/local/retirement-risk/three-women-laughing.webp` (1 photo replacing placeholder).
- **`InsightsPage.jsx`:** matched featured H1 (`43.2px` / `30px` at `x=120`), subtitle, and 9-card grid (`Retirement Risk`, `Life Events`, `Research`) with in-body category badges & verbatim local copy (flag: local WP has `"4 Artices"` typo on Market Risk card).
- **`ClientResourcesPage.jsx` & `tokens.css`:** added `.cr-hero-match` (`57.6px` H1 at `x=140`, `800px` hero card) + `.cr-brochure-grid` / `.cr-three-col` / `.cr-two-col`; wired sticky `Rates` tab to `#rates` (exported `RatesTab`/`DownloadsTab` kept intact); rebuilt Brochures & Spec Sheets as 10-card 4-col grid with Salesforce PDF URLs; replaced Service Forms with all 25 real local PDF pills; synced Comparisons (wired `#how-oceanview-mygas-compare`), Glossary definitions (`Fixed Annuity`, `Required Minimum Distribution`), and 2-card Case Studies & White Papers section (`H: 6790 vs 6932` at 1440, `12162 vs 12128` at 390).
- **`BlogPage.jsx` & `Page.jsx`:** added `variant="professional"` prop — `#blog` carries local's 11 filter categories, 12 text-only page-1 posts + `Older Posts →` archive toggle; `#professional-blog` carries `CD Maturity` H1 (`40px`, `x=120`) featured hero and 6 thumbnail cards with no category bar.
- **`ContactPage.jsx`:** matched local `/contact/` (`64px` H1 at `x=503`, `Department Contacts` 3-card band with `tel:`/`mailto:` links, `#contact-form` `43.2px` H2; removed prototype-only 4-tab bar).
- **`RetirementRiskPage.jsx`:** wired local photo + verbatim alt, H1 `57.6px` (`x=355`), H2 `43.2px`, H3 `20px`, and CTA `"Help manage retirement risks with one solution."`.
- **`HarbourviewFIAPage.jsx` & `ProductDetailPage.jsx`:** added `MSCI World Index` and `Equal Weight` tabs under `creditingStrategies` and new `Allocation Options Available` section (`#pdt-allocation-options`, 6 strategy links) in `sectionOrder` & sidebar nav (20/20 H2s matched).
- **`BoardPage.jsx` & `NewsroomPage.jsx`:** fixed duplicate `headingStyle` JSX warning in `BoardPage.jsx`, switched roots to `<main>`, aligned desktop heroes (`57.6px`) via `.board-hero-match` / `.newsroom-hero-match`, and rebuilt `#newsroom` to local's 4 real press releases (`43.2px` H2s) + `Compliance Corner` + 2-card `Applications` band (`H: 4981 vs 4858`, was `7022`).

**Verified:** `npm run build` passes with **0 warnings**; Playwright across all 9 pages at **1440px & 390px**: `0` horizontal overflow, `0` broken images, exact heading counts and desktop H1 alignment.

**Open / flagged for Matt:**
- Local typo `"Retirement Risk Series 4 Artices"` on `#insights` Market Risk card (kept verbatim for parity; quick fix if desired).
- Remaining minor sitewide items from earlier passes: shared `Footer` height gap (935px vs 1063px), `#products` 390px card/CTA spacing + dark-card badge contrast.

## 2026-12-09 (Partner microsites vs local WP, 1440 / 390) — Antigravity (Gemini)

**Ask:** Match `#cetera-landing` and `#lpl-landing` to local WP (`/cetera-landing-page/`, `/lpl-landing-page/`).

**Done:**
- **Assets imported (8 local WP photos):**
  - `public/assets/local/cetera/`: multi-generational cooking hero + Harbourview MYGA harbour couple + Harbourview FIA sailboat couple + CapLock FIA three women (`4/4` replacing stock placeholders).
  - `public/assets/local/lpl/`: sailboat couple hero + LevelCap ocean couple + Harbourview FIA harbour couple + Horizon MYGA multi-generational cooking (`4/4` exact).
- **`PartnerMicrosite.jsx`:** removed inline `fontSize` from `#pm-hero-title` (`S.h2` had overridden `.pm-hero__title`), fixing Cetera desktop H1 from `36px` → `44px / 50.16px` matching local (`44px / 50.2px`).
- **`LPLLandingPage.jsx`:** synced rate-sheet CTA labels to local (`View LevelCap FIA National Rate Sheet`, `View Harbourview FIA National Rate Sheet`, `View California FIA Rate Sheet`, `View Horizon MYGA National Rate Sheet`, `View California Horizon Rate Sheet`) and capitalized `Consider when:` sentences. Kept the 2026-12-07 `.pm-page--lpl` typography/hero pass and withheld numeric rate tables intact.

**Verified:** `npm run build` passes; Playwright vs local at **1440px & 390px**: `4/4` exact images on both Cetera & LPL (0 broken), Cetera H1 exact `44px/50.16px` (`x=120`), 0 horizontal overflow.

## 2026-12-09 (Campaign landings vs local WP, 1440 / 390) — Antigravity (Gemini)

**Ask:** Keep going on repo-to-local parity — matched `#national-senior-games`, `#protection-for-whats-next`, and `#alzheimers-awareness`.

**Done:**
- **Assets imported (12 local WP photos):**
  - `public/assets/local/nsg/`: golfing hero + pickleball player + swimmer + sailboat couple (replacing all 4 stock placeholders).
  - `public/assets/local/pwn/`: `AdobeStock_245746498-scaled.jpeg` hero + beach couple + biking couple + RV couple (replacing all 4 Unsplash placeholders).
  - `public/assets/local/alz/`: `Image.jpg` hero + family + planning advisor couple + older couple finances (4/4 exact match to local).
- **`NationalSeniorGamesPage.jsx`:** wired local photography, `57.6px` H1 + `.campaign-hero-match` (`x=140`), updated closing CTA to `Learn More About Oceanview` (`+rep=0`).
- **`ProtectionForWhatsNextPage.jsx`:** wired local photography, `57.6px` H1 + `.campaign-hero-match` (`x=140`), and synced hero lead, Conversation Guide goal, Continue the Conversation cards, CTA banner, and all 5 compliance disclosure paragraphs verbatim from local (`+rep=0`).
- **`AlzheimersAwarenessPage.jsx`:** wired local photography, `57.6px` H1 + `.campaign-hero-match` (`x=140, y=290` vs local `296`), and matched citation `(1)`.
- **`tokens.css`:** added `.campaign-hero-match` (`padding: 0 20px`, `.ov-hero-content { left: 120px }`) at `≥721px`.

**Verified:** `npm run build` passes; Playwright vs local at **1440px & 390px**: `4/4` exact images on all 3 pages (0 broken), 0 horizontal overflow, NSG `+rep=0`, PWN `+rep=0` (`Δ=11px` at 1440, `Δ=16px` at 390), ALZ `4/4` images & H1 within 6px.

## 2026-12-09 (Comparison pages vs local WP, 1440 / 390) — Antigravity (Gemini)

**Ask:** Keep going on repo-to-local parity — tackled `#harbourview-currentrate-myga-comparison` and `#caplock-harbourview-fia-comparison`.

**Done:**
- **Asset imported:** `public/assets/local/comparisons/harbourview-fia-hero.jpeg` from local WP, replacing `pwn-advisor-conversation.jpg` and `pwn-client-conversation.jpg`.
- **`ComparisonPage.jsx` & `tokens.css` (`.cmp-hero-match`):** switched hero from 800px + pill badge to local's compact `1400×460` hero with teal eyebrow, `54px/60px` H1 (`x=120` desktop / `x=44` mobile); aligned H2 (`clamp(30px,2.6vw,34px)`, lh `1.18`, `#1A2452`), intro/product/foundation copy (`16px`, `#374151`), card body (`14px/23.1px`), decision copy (`14px/24px`), and disclosures (`12px/19.2px #333333`).
- **`src/data/comparisons.js`:** synced MYGA comparison copy verbatim from local (intro card descriptions, start subheading + Harbourview option copy, CurrentRate/risk merged paragraphs, `"Locking vs. adjusting"` eyebrow, and the 5 additional Decision paragraphs; also fixed CurrentRate links to `#current-rate-fia`).

**Verified:** `npm run build` passes; Playwright vs local at **1440px & 390px**: exact hero box (`1400×460`) and hero image on both pages, exact H1 `x=120` (1440) and `x=44` (390), MYGA CSS diffs `42→17` / `44→17`, FIA `38→27` / `40→27`, 0 overflow.

## 2026-12-09 (Horizon MYGA + Topsider FIA vs local WP, 1440 / 390) — Antigravity (Gemini)

**Ask:** Pass 4 from the product audit — match `#horizon-myga` (`HorizonMYGAPage.jsx`) and `#topsider` (`TopsiderFIAPage.jsx`) to local WP (`/oceanview-horizon/`, `/topsider-fia-landing-page/`).

**Done:**
- **`ProductDetailPage.jsx`:** guarded `CurrentRatesBlock` dark rate card so empty rate sections (Horizon) render only the heading/sub without an empty card, and rendered optional `keyTerms.footnote` below `keyTerms.download`.
- **`HorizonMYGAPage.jsx` & `tokens.css` (`.pdt-horizon`):** enabled `heroLocalLayout: true` + 20px desktop hero inset (H1 exact `140,360` matching local), `hideSidebarCta: true`, added `currentRates` header (`Current Horizon MYGA Rates / Rates by contract term and jurisdiction.`), `navLabels.surrenderOptions`, `keyTerms.footnote` (`ICC25 OLA SPDA`), and synced copy verbatim from local (`Continue the Contract`, Free Partial Withdrawal Option, Principal Protection, rate guarantee point, income disclaimer) + `ctaHeadingStyle` (`clamp(30px,3vw,43.2px)`, `-0.025em`).
- **`TopsiderFIAPage.jsx` & `tokens.css` (`.pdt-topsider`):** enabled `heroLocalLayout: true` + 20px desktop hero inset (H1 exact `140,360` matching local), synced `incomeOptions.disclaimer` verbatim from local, and added `ctaHeadingStyle` (`clamp(30px,3vw,43.2px)`, `-0.025em`).

**Verified:** `npm run build` passes; Playwright vs local at **1440px**: Horizon H `7652` vs `7701` (`Δ=49`), Topsider H `7376` vs `7456` (`Δ=80`), both H1s exact `140,360`, 0 overflow (390px: 0 overflow; only active first-sidebar-pill color differs as on all product detail pages).

## 2026-12-09 (MSCI World FIA vs local WP, 1440 / 390) — Antigravity (Gemini)

**Ask:** Pass 3 from the product audit — match `#msci-world-fixed-indexed-annuity` (`MsciWorldPage.jsx`) to local WP (`/products/msci-world-fixed-indexed-annuity/`).

**Done:**
- **Assets imported:** `public/assets/local/msci-world/Box1-Image.jpg`, `Box2-Image.jpg`, `arrow-right-blue.svg` from local WP.
- **`MsciWorldPage.jsx` & `tokens.css` (`.msci-hero-match`, `.msci-world-page`):**
  - Hero: added missing eyebrow (`MSCI World FIA Crediting Strategy`), `Contact Us` primary CTA, `20px 0 0` padding, and `.msci-hero-match` inset (`57.6px` H1 lands at exact `x=140, y=333` matching local).
  - About the Index & Client Brochure bands: converted from full-bleed navy sections to rounded `#001F54` CTA cards inside `.ov-container`, matching local typography (`43.2/30px` H2, `15px/24px rgba(242,252,255,0.62)` body) and `Download PDF` / `Download` buttons (no `↓`).
  - Interactive 5-tab specification block: converted the 5 stacked sections (`Contract Features`, `Crediting Strategies`, `Riders`, `Terms`, `Settlement`) into interactive sidebar tabs showing only the active panel, matching local's layout and typography (`32/22px` panel H2, `13px` tab links).
  - Related-products photo carousel: rebuilt bottom block as local's photo-backed carousel (`Box1-Image.jpg` / `Box2-Image.jpg`, `28/26px` white display H3, `37×37` `arrow-right-blue.svg`, 2-up desktop / 1-up mobile + 6 pagination dots).

**Verified:** `npm run build` passes; Playwright vs local at **1440px** (`0/17` CSS diffs, H1 exact `140,333`, H `3969` vs `4281`, Δ`+312`) and **390px** (`0/16` CSS diffs, H `6433` vs `6586`, Δ`+153`, down from `Δ-2695`), `+rep=0`, 0 overflow. **All 14 of 14 product pages** now have 100% image parity with local WP.

## 2026-12-09 (Index Strategy pages vs local WP, 1440 / 390) — Antigravity (Gemini)

**Ask:** Pass 2 from the product audit — finish content + CSS parity for `#sp500-strategy`, `#russell-strategy`, and `#nasdaq-strategy` against local WP.

**Done:**
- **`SP500StrategyPage.jsx`:** removed 2 extra About paragraphs not on local, added the 7th strategy card (`Equal Weight — Allocation Option`) + local Salesforce `Explore Spec Sheet` links on all 7 cards, added the 3rd `Download Spec Sheet` CTA button under Why This Index.
- **`RussellStrategyPage.jsx`:** updated Available Strategies heading/intro verbatim from local and matched local's single strategy card (`Annual Point to Point with Cap Rate` + `Explore Spec Sheet` Salesforce link).
- **`NasdaqStrategyPage.jsx`:** matched local's 4 Key Facts bullets, updated Available Strategies heading/intro verbatim, and matched local's single strategy card (`Annual Point to Point with Cap Rate` + `Explore Spec Sheet` Salesforce link).
- **Shared typography (`SP500StrategyPage`, `RussellStrategyPage`, `NasdaqStrategyPage`, `tokens.css` `.strategy-page`):** matched back link (`<a>` `13px/29px`), H1 lh `1.16` (mobile `44px`), H3 `20px/23.2px/-0.5px` (mobile `34px`), body `16px/25.6px`, dark intro `16px/25.6px`, card body `14px/22.4px`, and CTA banner H2 `43.2px/-1.08px`.

**Verified:** `npm run build` passes; Playwright vs local at **1440px and 390px**:
- S&P 500: `0/36` CSS diffs, `+rep=0`, `1/1` exact image, 0 overflow.
- Russell 2000: `0/19` CSS diffs, `+rep=0`, `1/1` exact image, 0 overflow.
- Nasdaq-100: `0/19` CSS diffs, `+rep=0`, `1/1` exact image, 0 overflow.

## 2026-12-09 (FIA Overview vs local WP, 1440 / 390) — Antigravity (Gemini)

**Ask:** Pass 1 from the product audit — match `#fia-overview` (`FIAOverviewPage.jsx`) to local WP (`/products/fia-overview/`).

**Done:**
- **`FIAOverviewPage.jsx`:**
  - Hero: matched local typography (`clamp(35px,4vw,57.6px)`, lh `1.16` / `44px` at ≤600px; lead `18px / 29.7px #374151`, max-width `618px`) and verbatim local lead copy.
  - How They Work: 56px split gap with `480px` right card column (`.fia-overview-cards-col`), removed card icon tiles, matched `20px / 23.2px` (mobile `34px`) card headings and `14.5px / 21.75px` (mobile `24px`) body copy + verbatim local text.
  - Compare the line: switched from dark navy + 4 dark cards to local's **light tint (`--ov-surface-tint`) + 2 white product cards** (`Harbourview FIA` and `CapLock™ FIA`, `Cormorant Garamond 22px`, `HIGHLIGHTS` box `rgba(112,186,191,0.12)`, `#1A3070` `13px` links); removed LevelCap™ FIA and Topsider FIA from this overview to match local.
  - Side-by-Side & CTA: matched H2 (`42px / -0.84px`), body (`15px / 24px #374151`), `15px` buttons, and removed the `GET STARTED` eyebrow from the bottom `CTABanner`.
- **`tokens.css`:** added scoped `.fia-overview-cards-col` (480px desktop / 100% ≤900px) and ≤600px mobile type rules (`.fia-overview-page h1`, `.fia-overview-card-h3`, `.fia-overview-card-p`, `.fia-overview-bullet`).

**Verified:** `npm run build` passes; Playwright vs local `/products/fia-overview/` shows **0/31 CSS diffs** at both 1440px and 390px, 0 missing/extra real content blocks (4 eyebrow `<p>` vs `<span>` tag diffs only), 0 overflow. Remaining height gap (1440: 3529 vs 3327, Δ202; 390: 7202 vs 6648, Δ554) is primarily the shared footer.

**Flagged local copy quirks (matched verbatim per source-of-truth rule):** hero says `"three products"` while Section 2 eyebrow says `"TWO FIA PRODUCTS, MULTIPLE CREDITING STRATEGIES"`, and the Index-Linked Upside card starts lowercase `"credits are calculated in part..."` with `**`.

## 2026-12-09 (Product pages audit + quick wins vs local WP, 1440 / 390) — Antigravity (Gemini)

**Ask:** review local WP product pages vs repo product pages for images, CSS styles, and content; start fixing repo quick wins against local as source of truth.

**Done:**
- Full Playwright audit of all 14 product page pairs (`oceanview.local` vs `localhost:5174`) at 1440px and 390px.
- **`HarbourviewFIAPage.jsx`:** removed leaked raw HTML string (`id="pdt-important-information" style="scroll-margin-top:140px;">`) rendering as visible text at the top of `importantInfo`.
- **`CurrentRateFIAPage.jsx`:** replaced unreplaced bottom CTA placeholder (`Current First-Year Declared Rate X.XX%. Effective [DATE].`) with local's verbatim copy (`View the current first-year declared rate and effective date for your selected jurisdiction.`).
- **`CapLockFIAPage.jsx`:** updated `heroSubtitle`/`tagline` to local verbatim copy and added local's 13-paragraph `importantInfo` disclosures (height Δ1440 `2045 → 1069`, Δ390 `4474 → 2374`, matched text blocks `92 → 107`).
- **`SkyHarbourviewMYGAPage.jsx`:** replaced the `important-information` tailBlock paragraphs with local's 10-paragraph Important Information disclosures (matched blocks `128 → 138`).
- **`LevelCapFIAPage.jsx`:** updated `incomeOptions.disclaimer` to local's verbatim compliance paragraph (height Δ1440 `655 → 567`).
- **`tokens.css` (`.prd-hero-match`):** changed desktop `.ov-hero-wrapper` horizontal padding `35px → 20px` so `#products` desktop H1 lands at exact `x=140, y=306` matching local.
- **Index Strategy pages (`SP500StrategyPage.jsx`, `RussellStrategyPage.jsx`, `NasdaqStrategyPage.jsx`):** imported local `public/assets/local/strategies/Fixed-Interest-Strategy-Hero.jpg` (`1460×1560`, renders at exact local `568×607`) replacing the 3 wrong stock photos, and aligned H1 (`57.6/35px`), H2 (`43.2/30px`), H3 (`20px`), body (`16px #374151`), and dark-card body (`rgba(242,252,255,.72)`). CSS diff blocks dropped: S&P 500 `21→10`, Russell `11→4`, Nasdaq `11→4`. **13 of 14 product pages** now match local images + boxes 100%.

**Verified:** `npm run build` passes; Playwright re-audit at 1440px and 390px confirmed zero horizontal overflow, zero broken images, and exact H1/image parity on updated routes. Local WP (`~/Local Sites/ocean/`) untouched.

**Open (next passes):**
- **FIA Overview (`FIAOverviewPage.jsx`):** card theme/type mismatch (18/20 blocks) + 4 products in repo vs 2–3 on local.
- **MSCI World (`MsciWorldPage.jsx`):** 6 missing local card images (`Box1-Image.jpg`, `Box2-Image.jpg`, `arrow-right-blue.svg`), H1/H2/button styling, and expanded extra Crediting Strategies/Riders sections (`+994px` taller at 1440).
- **Index Strategy pages content:** missing `Explore Spec Sheet` links across all 3, missing `Equal Weight` card on S&P 500, and divergent Russell/Nasdaq strategy copy; minor H3/H1 line-height polish.
- **Horizon / Topsider:** hero inset (`heroLocalLayout`), missing Current Horizon MYGA Rates section on Horizon, missing Surrender Charges table on Topsider.
- **Harbourview FIA:** missing `MSCI World Index` tab under Crediting Approaches.

## 2026-12-09 (Products vs local WP, 1440) — Claude Code (Haiku 5.5)

**Ask:** "we are in the process of matching repo to local WP" — pick up the Products task.

**Done:**
- Live diff of `#products` (localhost:5174) vs `https://oceanview.local/products/` at 1440: text is identical apart from cookie banner and the "→" glyph; images match.
- Intro bands: text-column gap 72 → 56 (`prd-intro-row`, `tokens.css`). Local text column is 664px wide; repo was 648px. H2 positions now within 2px of local.
- Hero: H1 max-width 640 (`titleStyle` in `ProductsPage.jsx`), plus a `.prd-hero-match` wrapper that mirrors the product-detail hero inset (card padding 35px, text left 120px, title margin-top 10px). H1 now at y=306 and x=140, same as local.

**Open at 1440:** repo page is 5191px tall vs local 5361px. The whole gap sits in the shared footer: local 1063px vs repo 935px. Local's "Join Our Email List" is larger and its link rows are ~45px apart vs ~38px in the repo. Footer is sitewide, so it is a separate decision.

**Not checked:** 390 (repo 9386 vs local 10312) and 1024. Local's 1024 page scrolls horizontally, which is a local-side issue.

**390 check + CapLock badge fix:** repo 9386px vs local 10312px. Structural gaps: intro photo sits above the text (local: text first); category nav is a dropdown (local: two pills); hero button is 222px (local ~302px full width); cards run ~80px shorter. Fixed the CapLock rate badge overflowing its card: `rateBadge` can shrink (`minWidth 0`, `maxWidth 100%`), `rateBadgeLbl` wraps (no nowrap), and the card heading column is `flex: 1 1 200px` so it drops below the badge on narrow cards. Verified 390 and 1440: all badges inside their cards, 1440 layout unchanged. Not fixed: the badge sub-label on dark cards is `rgb(55,65,81)` on navy, which is nearly invisible.

**Intro photo order (390):** the white band's photo now sits after its text on mobile (`.prd-intro-img-right > .prd-intro-img { order: 2 }` under 900px). The navy band keeps the photo first, as local does. Desktop unchanged: white photo right, navy photo left.

**Category nav + hero CTA (390):** the mobile dropdown picker is gone. Mobile now uses the same category pill row as desktop, as a horizontally scrolling row (`catRowMobile`, `chipMobile`; the picker state, ref and outside-click effect were removed). Pills measure 249 and 237px, matching local. Products hero on mobile: 24px inset and full-width CTA (`.prd-hero-match` rules at ≤480px). CTA now x=44, w=302, matching local. Remaining: H1 sits 13px higher than local (219 vs 232), and the page is still ~1000px shorter than local lower down (cards / CTA / footer).

**Loose ends:** the repo dev server was started on 5174 for the comparison; `docs/parity/content-1440.json` was already modified before this session and was not touched.


## 2026-12-09 (Gemini CLI setup) — Claude Code (Haiku 5.5)

**Ask:** get Gemini CLI running in this repo.

**Done:**
- Gemini CLI 0.73.0 at `/opt/homebrew/bin/gemini`; API-key auth works.
- Added `.gemini/settings.json` so Gemini loads `AGENTS.md` (and `GEMINI.md` if present) as project context.
- Trusted the repo in `~/.gemini/trustedFolders.json` (user-level, not in git).
- Default model set to `gemini-3-flash-preview` in `~/.gemini/settings.json` (user-level): `gemini-3.1-pro` has zero free-tier quota.

**Decisions:** `.gemini/settings.json` is committed so other agents and machines get the same setup.

**Loose ends:** `AGENTS.md:324` has `@FIGMA.md`, which doesn't exist; Gemini logs a harmless import error on every run. Interactive mode not yet tested (headless only). `gemini-2.5-flash` is retired for new users.

## 2026-12-10 (Products page + component sweep) — OpenCode (DeepSeek V4.1 Flash) — 1440 / 1024 / 390

**Ask:** build `#products` (localhost:5173) and "make sure all pages are using components when needed".

**New components** (Components page → section `Products Catalog`, y = 11,000):
| Set | Variants | Text props |
|---|---|---|
| `Card / Product Catalog` | Tone=Light/Dark × Count=3/4/5 | Name, Rate, Rate Note, Title, Body, Ideal, Bullet 1–5, Link + `Show Rate` / `Show Ideal` booleans |
| `List / Check` | Tone=Light/Dark | bullet text (3 rows) |
| `Nav / Category Chip` | State=Default/Active | Label, Sub |
| `Nav / Product Tab` | State=Default/Active | Label |
| `Nav / Category Picker` | single | Value |
| `Stats / Item Display` | Size=Desktop/Tablet/Mobile | Value, Label (added in the sweep, see below) |

**Products frames** (after Press Release — 390, 200px gaps, x = 26,626 / 28,266 / 29,530):
| Frame | Figma height | Browser height |
|---|---|---|
| Products — 1440 | 5,167 | 5,191 |
| Products — 1024 | 4,916 | 5,073 |
| Products — 390 | 9,225 | 9,386 |

Structure: Header (desktop 3:58 / compact 3:640 at 1024 and 390 — matches localhost) → Hero / Page variant with the dock-couple photo → 40px gap → product nav (2 category chips + 3 product tabs; mobile = category picker + scrollable tab strip) → white Fixed Annuities band (480/403/358 photo + copy + 3 checks, then 2-up cards and the full-width Sky card) → navy Fixed Indexed band (photo left, same anatomy, 2 dark cards) → CTA / Banner ("Find the right annuity for your clients." / Contact Sales) → Footer Signup → Footer.

**Gotchas found (record these):**
- `resize()` resets sizing modes — every helper must re-apply `primaryAxisSizingMode`/`counterAxisSizingMode` *after* resize, or auto-layout frames freeze at the resize height.
- Frames appended to an auto-layout root need `layoutSizingHorizontal="FILL"`, otherwise they keep their 100px build width and centre off-canvas.
- `text` nodes have no `padding` — wrap the label in a frame to add spacing.
- Card inner rows (`Header`, `Heading`, `Bullets`, `Label Wrap`, `Bullet n`, List rows) must be **FILL**, not fixed, or a resized card keeps its 588px desktop innards and overflows. Instances created before the change need the override re-applied per instance.
- The last card in the Fixed Annuities grid (Sky) is **full width**: 1200 / 960 / 358.
- **Mobile Hero / Page renders broken when the instance carries any override** (text, fill, button label): lines compress and overlap. Fix used here: bake the copy + photo into the `Size=Mobile` variant and place a **no-override instance**. The desktop/tablet variants are unaffected. Also fixed the hero `Eyebrow Wrap` height (was 10px, clipping the 16px eyebrow).
- The capture tool renders multi-line text unreliably at scale < 1 — verify hero type at scale 1.

**Component sweep:** existing pages were checked. CTA sections already wrap a `CTA / Banner` instance; Homepage stats already use `Stats / Item`. The only hand-built repeated block left was **Our Story's 4 stats** (×3 widths) — replaced with the new `Stats / Item Display` instances. Remaining hand-built: Homepage ×5 `Hero`/`Rates CTA` and Our Story `Hero` (text-only, no image) — both are one-off composites with no matching component variant yet; flagged for a `Hero / Home` + `Hero / Text` pair.

## 2026-12-09 (product important info) — OpenCode (DeepSeek V4.1 Flash) — HVM + Harbourview FIA disclosures

- Added local's full **Important Information** disclosure block to `harbourview-myga` (11 paragraphs) and `harbourview-fia` (14 paragraphs), rendered by the existing `importantInfo` path before the bottom CTA.
- Local's rate tabs render **empty panels** (values injected client-side), so our published-schedule values remain an improvement over an empty tab set.
- Audit improvement: HFIA missing blocks 34 → **20**, HVM 22 → **11**; heights converged by ~1.0–1.3k px.
- Verified 1440: section present, no overflow, no console errors.

## 2026-12-09 (product rate sections 2) — OpenCode (DeepSeek V4.1 Flash) — CapLock + Sky

- Added local **Current rates** sections to `caplock` ("Current CapLock FIA Rates", 5/7-year guaranteed caps 9.60% / 9.55%) and `sky-harbourview-myga` ("Current Sky Harbourview MYGA Rates", 3/5/7/10-year Standard band), with local sub-copy and effective dates.
- LevelCap has **no** current-rates section on local, so none was added.
- Verified both at 1440: section renders first, tabs and rates display, no overflow, no console errors.

## 2026-12-09 (product rate sections) — OpenCode (DeepSeek V4.1 Flash) — HVM + Harbourview FIA

- Added local's **Current rates** section to `harbourview-myga` and `harbourview-fia` product pages, using the existing `CurrentRatesBlock` (term tabs + rate + note) and local's headings/copy:
  - HVM: "Current Harbourview MYGA Rates / Lock in a guaranteed rate for a defined period." with 2–10 year terms, Standard band values, $70k+ note, effective 2026-11-20.
  - HFIA: "Current Harbourview FIA Rates" with local's cap explanation, 3/5/7/10-year terms, S&P 500 cap values.
- Section renders first in the page body, matching local's order; sidebar gains "Current rates" at the top.
- Verified 1440/390: section present, rates display, no overflow, no console errors.

## 2026-12-09 (series imagery) — OpenCode (DeepSeek V4.1 Flash) — RRS / Life Events imagery

- Series article images (ArticleTemplatePage `s3.img`) now render **4:3 with object-fit cover**, matching local's crop instead of repo squares. That alone made the four LES pages and RRS Market Risk match local image-for-image.
- Imported local photography for the remaining five: `life-events` (RV couple), `retirement-risk`, `rrs-inflation-risk` (outdoor walk), `rrs-interest-rate-risk` (lighthouse), `rrs-longevity-risk` (beach family). `retirement-risk` still has an unmatched local banner image (1200×260) that has no slot in the repo layout.
- Re-audit: 5/5 routes now match local image-for-image (retirement-risk 1 of 2).

## 2026-12-09 (press release fixes) — OpenCode (DeepSeek V4.1 Flash) — release matches local: video, no sidebar, no CTA

- Removed the **"Questions about this announcement?" sidebar** and the closing CTA from the press-release template render (they were repo additions, not on local).
- Removed the **May 12 date** from the article header — local's article does not show one (it only appears in the Newsroom listing).
- Added the local **video** (`Oceanview-16.mp4`, 1920×1080, 36 MB) between the intro and "Announcement:", with controls/autoplay/muted, 16:9.
- `ArticleTemplatePage`: `date`, `sidebar` and `cta` are now optional, and a `video` block type exists.
- "About Oceanview Life and Annuity Company" rendered as a bold paragraph (local has no heading there).
- Verified: video loads 1920×1080, no sidebar/date/CTA, no overflow, no console errors.

## 2026-12-09 (pickleball template) — OpenCode (DeepSeek V4.1 Flash) — landing rebuilt to local's template

- The generic LocalPage renderer was the problem: it showed a "Pickleball" hero, a stray image gallery and flattened text.
- New **`PickleballPage.jsx`** follows local `/pickleball/`: hero (eyebrow "Proud Sponsor of USA Pickleball", "Confidence on the court. / Clarity for what's ahead.", local body, Explore Oceanview CTA), "What is a fixed annuity?" split with check list + photo, "Why Consider Oceanview?" split with photo + tinted 4-item card, products split (MYGA / FIA) with CTA, and the closing "retirement game plan" panel.
- Route `pickleball` re-added to PAGE_ROUTES explicitly (it had come from LOCAL_PAGES keys, so removing the port dropped it). Press-release route unchanged.
- Verified 1440/390: template order matches local, no overflow, no broken images, no console errors.

## 2026-12-09 (pickleball) — OpenCode (DeepSeek V4.1 Flash) — Pickleball page replaced by the release

- **Removed the old Pickleball landing** (ported `pickleball.json` + `public/assets/local/pickleball/`, 2.4 MB).
- **`#pickleball` now renders the press release** (`PressReleasePickleballPage`), so Insights → Pickleball follows the local release content. `#press-release-pickleball-2026` remains as an alias.
- Local `/pickleball/` link mapping still resolves to the `pickleball` route.
- Verified both routes: correct H1, no overflow, no broken images, no console errors.

## 2026-12-09 (press release) — OpenCode (DeepSeek V4.1 Flash) — Pickleball title-sponsor page

- New route **`#press-release-pickleball-2026`** (`PressReleasePickleballPage.jsx`) ported verbatim from local `/press_releases_list/oceanview-named-title-sponsor-of-the-2026-oceanview-usa-pickleball-national-championships/` — title, May 12 2026 date, 15 blocks including both pull quotes and the "About Oceanview" section.
- `ArticleTemplatePage` gained a **`quote` block** (teal left rule, navy 17px, optional attribution) for press-release pull quotes.
- Newsroom card updated to local's exact title/date and its "Read more" now opens the page.
- Verified 1440 + 390: all 15 local blocks present, no overflow, no console errors.

## 2026-12-09 (rates cards + sales tools) — OpenCode (DeepSeek V4.1 Flash)

- **Individuals + Professionals** no longer show `X.XX%` / `Effective [DATE]` placeholders. Both render the published tables (Harbourview, CurrentRate, Sky, Harbourview FIA, CapLock) via `BandTable` / `StrategyTable`, exported from `RatesPage.jsx`. Individuals total-assets stat set to local's **$14.0 Billion**.
- **Sales Tools**: the nav target is local `/fia-sales-tools/`, which is **FIA-only**. Reverted the route to the designed `SalesToolsPage`, removed the MYGA section, and set local's eyebrow/title ("For Professionals" / "FIA Sales Tools and Resources"). The earlier switch to `fia-myga-sales-tools` was the wrong local page.
- Still open on that page: local shows **17 preview-image thumbnails**; the repo design uses icons (no images). Text still differs by ~18 blocks.

## 2026-12-09 (rates) — OpenCode (DeepSeek V4.1 Flash) — rates moved to local's published schedule

- **`src/data/ratesPage.js` rewritten to local `/rates/`** (effective 2026-11-20; CurrentRate 2026-12-07):
  - Harbourview MYGA 2–10 yr, two bands ($20,000–$69,999 / $70,000+) — values from local.
  - CurrentRate MYGA 5-Year Contract 7.15%, renewal spread 1.00%.
  - Sky 3/5/7/10 yr, two bands.
  - Harbourview FIA fixed row 7.75/7.25/9.00/9.40; CapLock guaranteed caps 9.60/9.55; group labels ("Guaranteed n-yr Caps", "Pars") and effective-date notes from local.
  - Horizon MYGA, Topsider FIA and the third "Premier" band removed — local's rates page does not publish them.
- **CurrentRate product page** gains the local rate block (7.15% / 1.00%, effective 2026-12-07) — previously missing entirely.
- Verified table-for-table against local: identical values.

## 2026-12-09 (QA sweep) — OpenCode (DeepSeek V4.1 Flash) — 86 routes × 4 widths

Full sweep at 1440 / 1280 / 1024 / 390: overflow, console/page errors, broken images, missing `alt`, tap targets, invalid in-page links, clipped text. Report: `docs/parity/QA-SWEEP.md`; screenshots of 8 key pages at 3 widths in `.review-shots/qa/`.

**Found and fixed:**
- **Horizontal overflow at 390 on 6 routes** (`downloads`, `renewal-rates`, `agent-portal`, `design`, `harbourview-myga`, `sky-harbourview-myga`). Cause: the closed mobile drawer is parked at `translateX(100%)`, which Chrome counts in `scrollWidth` on those routes. Fix: `html, body { overflow-x: clip }` (clip, not hidden, so `position: sticky` keeps working). Re-checked: 0 overflow.
- **Tap targets**: buttons/CTA pills/summaries under 44px on phone (Read Bio 31px, Download PDF 31px, newsroom pagination 35px, etc.). Fix: `≤767px` min-height 44 for `button`, `.ov-btn`, `a.ov-btn`, `summary` (inline `.ov-text-link` CTAs excluded as prose links). Counts dropped e.g. client-resources 56→41, newsroom 27→9, board 10→1.

**Final state:** 0 overflow, 0 console errors, 0 broken images, 0 invalid in-page links, 0 missing `alt` at all four widths. Remaining <44px targets are inline text-link buttons and the hidden skip link. Clipped: only SR-only H1s (`pm-sr-only`) and product-card titles that wrap normally — not defects.

## 2026-12-09 (heading audit) — OpenCode (DeepSeek V4.1 Flash) — sitewide h1–h6: 400, upright, colour check

Crawled **86 routes / 1,049 headings** at 1440.
- **Before:** 45 violations — 20 CTA-banner `h2` at 800 and 25 footer "Join Our Email List" `h2` at 500. No italics in any heading itself, but accent `<em>` children were italic.
- **Fix:** new sitewide rule at the end of `tokens.css` — `#app h1–h6` **and all their descendants** are `font-weight: 400 !important; font-style: normal !important` (inline styles lose, accents included). The footer signup title therefore becomes 400; local renders 400 there too.
- **After:** **0 violations** — every heading 400 / normal.
- **Colours:** five values sitewide, all intentional — `#0D1F4E` (723), `#F2FCFF` on dark (296), `#233D7C` (14, local h2 navy on Leadership), `#1A2452` (10, home card titles — verified identical on local), `#2494C1` (6, accent/eyebrow only; now just the internal `#nav-dropdowns` demo).
- **Professionals fix:** the two category `h3`s ("Fixed Annuities", "Fixed Indexed Annuities") were 11px teal uppercase; local renders 22px navy display. Now `#0D1F4E`, 22px, 400.

## 2026-12-09 (about heroes) — OpenCode (DeepSeek V4.1 Flash) — About sub-page hero images

Checked all About sub-page heroes at 1440 against local:
- **About** — repo `hero-golf-men.webp` and local `three-men-walking-talking-at-golf-course…webp` are the **same image** (perceptual-hash distance 0). No change.
- **Leadership** — repo `hero-older-couple-agent.webp` and local `oceanveiw_life_annuity_older-couple-meeting-with-agent.webp` are the **same image** (hash 0). Repo hero kept (Matt's earlier call).
- **Board of Directors** — was `lighthouse.jpg`; now local's `sunset-beach-ocean-pinks-blues…webp` (`public/assets/local/board/hero-sunset-beach.webp`).
- **Newsroom** — was `two.jpg`; now local's newsroom hero (`public/assets/local/newsroom/hero-newsroom.jpg`, from `/wp-content/uploads/2026/10/`).
- **Our Story** — neither repo nor local has an image hero (centered text hero). Consistent.
- **Board CTA heading** — "Backed by experienced leadership built for the long term." set to **font-weight 400** (was the 800 default); verified 400 at 1440. Local renders 43.2px vs repo 42px; size left as is (weight was the ask).

## 2026-12-09 (content pass 2) — OpenCode (DeepSeek V4.1 Flash) — legal pages + sales tools from local

**Direction:** Matt — keep going until all pages match, copying local verbatim.

- **Privacy (`PrivacyPage.jsx`) rewritten from local's September 1, 2026 notice** (all 59 blocks, verbatim). Re-audit: **0 local blocks missing** (1 repo-only shell line). Subsection titles detected from short paragraphs and rendered as `h3`.
- **Disclaimers (`DisclaimersPage.jsx`) rewritten from local's page** (43 blocks verbatim, incl. local's staging URLs and truncated sentences, per instruction). Still short: local additionally shows **Credit Suisse Retiree Balanced Index attributions** that only appear after interacting with the page; they are not yet ported. Re-audit: +12 local / -34 repo because the visible block set differs (tab/accordion content).
- **`#sales-tools`** renders the ported local page (`LOCAL_PAGES['sales-tools']`), replacing the custom `SalesToolsPage`. Images went 0 → 9 of local's 17 (ported JSON is incomplete).
- Image fixes and the full audit are in the entry below and `docs/parity/`.

**Next:** live rates (professionals / rates / individuals / 5 product pages), Credit Suisse attributions, remaining imagery, blog/sales-tools port regeneration.

## 2026-12-09 (audit) — OpenCode (DeepSeek V4.1 Flash) — content + image audit vs local (57 routes)

**Ask:** run an image and content audit for the repo against local.

**Method:** Playwright sweep of all 57 routes in `src/data/localPages/linkMap.json` at 1440px. Text = visible blocks inside page content (header/footer/nav/forms/drawer excluded), aligned with an LCS. Images = every `<img>` + non-gradient background, matched by filename **or** 8×8 perceptual hash (±12 bits) with an aspect guard. Reports in `docs/parity/` (`README.md`, `content-1440.json`, `CONTENT-1440.md`, `CONTENT-CLASSIFIED-1440.md`).

**Images fixed this pass (local photography imported into `public/assets/local/…`):**
- `agent-faqs` → sailboat hero · `agent-portal` → woman-on-phone · `client-resources` → two-women-contract · `faq` → AdobeStock 842798687 · `topsider` → sailboat hero
- `individuals` → elder-woman-in-backyard
- `our-story` → 1987 lighthouse + Bayview beach couple (now 4:3 crop, local)
- `compliance-corner` → local hero file imported, but the repo hero is 800px tall vs local's 440px, so it still scores as unmatched (layout, not image).

**Audit findings — content (not styling):**
- **Rates are placeheld in the repo:** `professionals`, `rates`, `individuals`, `sky-harbourview-myga`, `harbourview-myga`, `harbourview-fia`, `caplock`, `current-rate-fia` show `Effective [DATE]` / `[Select Guarantee Period]` where local has live rates and effective dates. Largest single source of missing text; compliance-held.
- **Editorial/legal:** `privacy` (repo Jan 1 2025 vs local Sep 1 2026 notice), `sales-tools` (repo's own MYGA/FIA tools page vs local `/fia-sales-tools/`, 17 images), `blog` / `professional-blog` (different article sets and thumbnails), `client-resources` (product cards vs brochure grid), `disclaimers` (local has an image block).
- Remaining image gaps after this pass: `blog`, `professional-blog`, `insights`, `sales-tools`, `national-senior-games`, `cetera-landing`, `lpl-landing`, `protection-for-whats-next`, `retirement-risk`, LES/RRS heroes.

**Verified:** `npm run build` passes; targeted re-audit shows 7 of the 8 touched pages now match local image-for-image (the 8th is the hero-height difference above).

**Content direction (Matt): "local for content".** First migration: `#sales-tools` now renders the ported local page (`LOCAL_PAGES['sales-tools']` → `fia-myga-sales-tools.json`) instead of the custom `SalesToolsPage`; images on that route went 0 → 9 of local's 17 (the ported JSON itself is incomplete and needs a re-extract). Local's `disclaimers` page was reviewed for porting and has defects that need client sign-off before copying: staging URLs (`www.oceanviewstg.wpengine.com`) and truncated words ("…are licensed for use b Oceanview", "…Index h been licensed", "…sold, or promo Russell").

## 2026-12-09 (nav) — OpenCode (DeepSeek V4.1 Flash) — sitewide navigation links matched to local WP

**Ask:** all repo pages to match local — scoped by Matt to **navigation links**.

**Footer (`Footer.jsx`) — rebuilt to local's four columns, exact labels and order:**
- **Individuals:** Products · Rates · Client Resources · Downloads · For Individuals
- **Financial Professionals:** Rates · Products · Sales Tools · State Approval Charts · Get Appointed Now · Contact · Agent Portal
- **About Oceanview:** About · Leadership · Board of Directors · Insights · Newsroom · Contact
- **Resources:** Insights · FAQs · Client Resources · Downloads · Blog
- Replaced the repo's old Products / Company / Client Resources / Insights columns (which still listed Horizon MYGA, LevelCap, Topsider, Case Studies, Cookies Preferences, White Papers, etc.).
- Hrefs remapped to repo routes (`#products`, `#rates`, `#client-resources`, `#brochures`, `#individuals`, `#sales-tools`, `#state-approval`, `#get-appointed-now`, `#contact`, `#agent-portal`, `#about`, `#leadership`, `#board`, `#insights`, `#newsroom`, `#faq`, `#blog`). All targets exist.
- Social order now X then LinkedIn, matching local (same hrefs).
- Legal row already matched: Privacy Notice · Disclaimers · Accessibility · Sitemap · Contact.

**Header (`Header.jsx`):** desktop mega-menus already matched local (About 5 links, Products 5 + Compare the full FIA line, Client Resources 5, Insights 3, Blog, Individuals/Professionals). Only fix needed: the mobile drawer rendered **Blog as a `<button>`**; it is now a real anchor (`#blog`) like local. Drawer keeps all five product links (local's drawer shows only two under a non-linking "Fixed Annuities" — treated as a stale WP menu, Matt decision). Sitemap stays `/oceanview/sitemap.xml` (Matt decision; repo has no /sitemap/ page).

**Verified:** footer DOM compared to local column-for-column (headings, labels, order, legal links) — identical. `npm run build` passes. Footer screenshots checked at 1440 and 390.

## 2026-12-09 (later) — OpenCode (DeepSeek V4.1 Flash) — repo matched to local WP: Leadership, Homepage, product chrome

**Direction:** local WP is the reference and the repo adapts. **Exception (Matt): the repo Leadership hero is correct — left untouched, grain included.**

**Leadership (`LeadershipPage.jsx`, `tokens.css`):**
- Team grid now **4 / 2 / 1** columns (`≤1100` two, `≤560` one, 40px gap) via `.lead-team-grid`, matching local `.ov-team-grid`. Card geometry verified equal: body 268×355 at 1440, 458×245 at 1024, 356×267 at 390.
- Sections use `var(--ov-section-py)` (80/64/48/36) instead of 100/60 and 60/120. H2 margin 16.8, body margin 17, eyebrow row 10 — local's rhythm.
- Intro paragraph changed to local copy ("…supporting our ability to meet long-term obligations to policyholders.").
- Added the missing **10th team member, Matthew Baker, Chief Marketing Officer**, with local bio.
- **Not copied (local defects):** local pins H2/CTA to 42px at every width via page-id-12 (repo keeps the responsive clamp, Matt's call); local footer signup title renders 43.2/400 because `.ov-ds h2 !important` beats `.ov-footer-signup-title` (repo keeps 28/500, Matt's call).

**Homepage (`HomeV2Page.jsx`, `tokens.css`):**
- Product subhead → `var(--ov-teal-300)` (#71BABF, was #70BABF).
- Resource card title tracking -0.3px (was -0.4).
- Signup button 15px / 24px, no tracking; consent line #4A5568 with 0.08em.
- Product cards `min-width: 0` so the one-column grid no longer overflows at **320px**.
- Newsletter "40px higher" is upstream only: the band is 283px tall on both; the offset comes from the repo hero being 40px shorter than local. No change (hero stays repo-correct).

**Product detail pages (`ProductDetailPage.jsx`):**
- Document-link rows: titles now 18px / 29px / #2B3A4F (were 14px), matching local's 18px link + 14px label.
- CurrentRate `importantInfo` paragraphs 14px / 1.65 (were 12 / 1.6).
- Style diff per page after the pass (sequence alignment, 1440 / 390): HVM 2/2, Sky 17/18, CR 19/19, HFIA 6/6, CapLock 0/1, LevelCap 0/0. Sky/CR counts are mostly the same element counted twice (button wrapper), not separate defects.
- **Remaining page-height gap is content:** local rate tables and extra disclosures are not in the repo (compliance-held). Repo is short by HVM 1,274 · Sky 1,781 · CR 637 · HFIA 2,603 · CapLock 2,372 · LevelCap 531.

**Sitewide footer fix:** `≤1100` the signup grid columns are `minmax(0,488px) minmax(0,538px)` and the form row wraps. Removes the pre-existing document overflow at 1024/960/900 (1050/1090 wide before).

**Verified:** `npm run build` passes. No horizontal overflow on Leadership, Home and Products at 1440 / 1280 / 1100 / 1024 / 960 / 900 / 390 / 320. Leadership grid screenshots match local at 1440.

**Open:** rate tables and disclosures need compliance sign-off; `Learn How MYGAs Work.` is a 14px paragraph in the repo but an 18px link card on local; local footer title and the 42px heading pin remain local bugs.

## 2026-12-09 (About, footer, Our Story, Leadership) — Claude Code (Haiku 5.5) — match local to repo / repo to local

**Ask:** match the About, Our Story and Leadership pages between the repo (`npm run dev`, hash routes) and local WordPress (`oceanview.local`) for text, images, styles and colours; footer signup on every page to match local.

**Commits pushed to `homepage-ambest-disclosure`:** `e1179e6` (About rebuilt to local, footer signup), `fc1508e` and `c1ddd93` (`.clinerules` notes), `ea3916b` (Our Story type and colours, heading accents upright, footer disclaimer), `f080bae` (Our Story and Leadership images). Later local-only work is listed below; `JOURNAL.md` itself is not committed.

**Decisions (repo):**
- Heading accents are upright, not italic, across the site (repo rule). Body quotes and notes keep their italics.
- Footer signup (shared, every page): three fields (First Name, Last Name, Email), Sign Up, local title and copy, consent line 11px at full opacity, disclaimer `#F2FCFF` at full opacity. Routes that hide the signup are unchanged.
- CTA heading weight is 400 on About, Our Story and Leadership. The shared CTA banner default (800) is unchanged.
- Our Story: title 57.6px, H2 43.2px (1.1 line height), body `#374151` at 1.6, timeline years 16px uppercase, stat labels 1.2px. The 2004 card and AMBEST use local's files (AMBEST at 153×114 `contain`).
- Leadership hero uses local's older-couple photo (`public/assets/local/leadership/`). `PageHero` has a new optional `contentStyle` prop (not used elsewhere). The Leadership page passes left padding 40 and the headline maxWidth 640 so the copy wraps like local.
- The About A.M. Best note is the homepage footnote style (13px, centred, tint pill, 40px bottom gap).

**Local WordPress (not in this repo; CSS in `theme/oceanviewlife/oceanview-wpbakery.css`, page-scoped blocks for `page-id-11` About, `page-id-12` Leadership):** About first Learn More link 18px/29px/600; About A.M. Best row padding and white background; Leadership hero grain and copy gap 40. Backups are in the scratchpad (`oceanview-wpbakery.css.before-*`).

**Corrections to earlier notes:** earlier "matches" for images and fonts were based on file names, sizes and the first font name. They were wrong. Checks are now by rendered pixels and computed box styles. Several photos are the same image with a different crop or shape (2004 card, AMBEST).

**Open:**
- Local "Backed by Bayview" image still needs the repo photo (`public/assets/AdobeStock_1231908414@0.3x.jpg`) set in WordPress; a CSS swap didn't work.
- Local Leadership hero has no grain texture; the repo has one.
- Leadership CTA heading is 400 in the repo now; check against local after the CSS change.
- The local cookie banner covers the bottom of the hero and shifts colour readings, so measure with it hidden.
- Figma frames for About, Our Story, Leadership and the footer may be out of date with these changes.

## 2026-12-10 (Press release) — OpenCode (DeepSeek V4.1 Flash) — Pickleball press release, 1440 / 1024 / 390

**Ask:** design the press release at `/press_releases_list/oceanview-named-title-sponsor-of-the-2026-oceanview-usa-pickleball-national-championships/`, then "look in repo" — the repo already has it at `#press-release-pickleball-2026` (`PressReleasePickleballPage.jsx` → `ArticleTemplatePage`, layout `post`), so the Figma page follows that design rather than the legacy WP page.

**Frames** (y=0, after Newsroom — 390, 200px gaps):
| Frame | x | Height | Repo |
|---|---|---|---|
| Press Release — 1440 | 23,172 | 3,465 | 3,541 |
| Press Release — 1024 | 24,812 | 3,818 | 4,052 |
| Press Release — 390 | 26,036 | 6,886 | 7,092 |

Layout: back link → press-release eyebrow → H1 42/40.96/28 (max 860) → date → body blocks (15/1.7, bold "Announcement:", two blockquotes with a 3px teal rule at 17/1.65) → "About Oceanview Life and Annuity Company" H3 → sticky-style navy sidebar (320, 28/24 padding, 18px PP Editorial, mint Contact Us) → CTA banner ("Explore Oceanview annuities." / View Products) → footer signup → footer. At 390 the sidebar drops below the article at full width, as the repo does.

**New text styles:** Post H1 (three sizes), Post H3 (three sizes), Body/Post, Body/Post Bold (Semibold — PP Mori has no Bold), Body/Post Quote, Body/Sidebar.

**Note:** the earlier draft (built from the WP page) was replaced; heights run ~2–6% short of the browser because PP Mori sets tighter in Figma.

**Revision (5173 build):** the localhost:5173 version is newer than the repo-preview build — single column (no sidebar, no date, no CTA), a 16:9 **video** block (`assets/local/press-release-pickleball/Oceanview-16.mp4`) after the third paragraph, and a bold "About Oceanview Life and Annuity Company" line instead of an H3. Frames rebuilt to match: 1440 = 3,383, 1024 = 3,366, 390 = 6,355 (browser: 3,452 / 3,618 / 6,660); the video is represented by a still frame at 16:9 (hash `96a34525…`). Its footer uses four new columns (Individuals / Financial Professionals / About Oceanview / Resources) — the master `Footer` component still has the older Products / Company / Client Resources / Insights sets, so the page uses the master component pending a global footer decision.

## 2026-12-10 (overlap audit) — OpenCode (DeepSeek V4.1 Flash) — Artboard spacing audit

**Ask:** check for artboard overlaps.

**Design page:** 20 artboards, **0 overlaps**. Three spacing defects fixed — `Newsroom — 1440` and `Newsroom — 1024` were touching (0px gap), and `Board — 390 → Newsroom — 1440` had a 974px gap. All 20 frames are now re-spaced in page order with a uniform 200px gap (Homepage ×5 → About ×3 → Our Story ×3 → Leadership ×3 → Board ×3 → Newsroom ×3), last frame ending at x = 22,972.

**Components page:** two section overlaps found and fixed — `Footer` overlapped `Overlays` (890 × 656) and `Overlays` overlapped `Page Blocks` (890 × 218). Sections resized to their content and re-stacked with 140px gaps; now 0 overlaps across the seven sections.

## 2026-12-10 (Newsroom) — OpenCode (DeepSeek V4.1 Flash) — Newsroom, 1440 / 1024 / 390

**Ask:** build the Newsroom page next.

**Frames** (y=0, after Board — 390):
| Frame | x | Height | Repo |
|---|---|---|---|
| Newsroom — 1440 | 20,492 | 5,665 | 6,497 |
| Newsroom — 1024 | 21,932 | 5,741 | 6,467 |
| Newsroom — 390 | 23,132 | 8,652 | 10,261 |

Sections: hero (no CTA, as the repo) → six-tab category bar (All active; horizontally clipped at 390 to show the scroll) → search field → five articles (category rule, date, title, body, Read more + Download rate sheet pills) → pagination → client-resources band (rates with tabs and the 3×7 rate table, brochures 4/2/1-up, applications, service forms) → CTA → footer signup → footer. Mobile hero uses the hugging Mobile variant (312px).

**Deliberate simplification:** the brochures/applications cards show the real titles and actions but omit the per-card body copy (not in the source I could read without inventing text), so the band is ~1,500px shorter than the browser at 1440. Rate figures and article copy are the real strings.

**Also fixed while checking:** Newsroom hero CTA hidden (repo hero has none), product-card action pills stacked so they no longer overflow a 285px card, header pill opacities, and a stray page-level Forms row removed.

## 2026-12-10 (mobile overlays) — OpenCode (DeepSeek V4.1 Flash) — Overlay + scrim check

**Ask:** make sure the mobile overlays are correct.

**Drawer overlay (`Drawer — open (390)`):** verified — 390×844 frame, 50% black scrim full-bleed and beneath the drawer, drawer 320 wide right-aligned (x=70) at full viewport height. Both `Navigation / Drawer` variants normalised to 320×844 (they were 964) so the component matches the viewport it is placed in; closed content 842/844, expanded (Products submenu open) 842/844 — nothing clipped, CTA pills still pinned bottom.

**Hero scrims on 390:** `Leadership — 390` and `Board — 390` had lost the navy gradient — their per-instance image fill override replaced the card's fill list, leaving the photo unscrimmed. Re-applied the component's gradient (0.82 → 0.40 → 0). All five mobile heroes now carry their overlay: About / Leadership / Board gradient, Homepage solid 0.88, Our Story has no photo hero.

## 2026-12-10 (mobile heroes) — OpenCode (DeepSeek V4.1 Flash) — 390 heroes are content-hugging

**Ask:** mobile hero heights should hug so they stay flexible.

**Change:** `Hero / Page` → `Size=Mobile` is now content-driven. The hero card is auto-layout (fixed 350 width, hugging height) with the photo and the nav scrim as stacked fills rather than a fixed overlay frame, the copy in flow with 28/20 padding, and the white shaper pinned to the bottom edge by an absolute `MAX` constraint. The component hugs at 390. Every mobile instance inherits it, and each page's eyebrow now sizes to its label (`BOARD OF DIRECTORS` was wrapping at a fixed 67px).

**Resulting 390 hero heights:** Homepage 494 · About 424 · Our Story 351 (already hugging) · Leadership 393 · Board 447. Frames below reflow automatically.

**Note:** 768/1024/1440 heroes are still fixed by their Desktop/Tablet variants — only the mobile variant was asked to hug.

## 2026-12-10 (Board) — OpenCode (DeepSeek V4.1 Flash) — Board of Directors, 1440 / 1024 / 390

**Ask:** build the Board of Directors page next.

**New component:** `Card / Board Member` (Page Blocks) — Size=Desktop (373) / Tablet (460, used at 1024) / Mobile (358). Teal rule, Name and Bio properties (220-char preview), plus a Read Bio button.

**Frames** (y=0, after Leadership — 390):
| Frame | x | Height | Repo |
|---|---|---|---|
| Board — 1440 | 16,264 | 3,393 | 3,405 |
| Board — 1024 | 17,904 | 3,634 | 3,758 |
| Board — 390 | 19,128 | 6,971 | 7,067 |

Sections: sunset-beach hero ("Independent oversight. Proven expertise." + Leadership CTA) → 3/2/1-column board grid on tint (9 cards, 48/40 gaps, rows equal-height) → CTA banner ("Backed by experienced leadership built for the long term.") → footer signup → footer. New text styles: Board Name (22/18.432/18), Board Bio 14/23.52, Label/Read Bio.

**Note:** `figma_import_image` was removed from the toolset mid-session, so the hero photo was uploaded through `upload_assets` + a curl POST (imageHash `35d2a2be…`), then the placement node was deleted.

**Follow-up:** Board CTA heading set to weight 400. Figma already used PP Editorial New Regular (`Display/Page H2`, weight 400); the repo's `BoardPage.jsx` was missing `headingStyle={{ fontWeight: 400 }}`, so `CTABanner` was falling back to its 800 default — added, verified at 1440 (PP Editorial New, 42px, weight 400), `npm run build` passes.

## 2026-12-10 (QA pass) — OpenCode (DeepSeek V4.1 Flash) — Components + details audit

**Ask:** fix components and details across all Figma pages.

**Audit (14 frames + all component masters):** three defects found.
- Our Story — 1440 and 1024: footer social buttons squashed to 44 × 15 → restored to 44 × 44.
- Leadership — 1024: signup consent line collapsed to one 10px line → un-collapsed.
- Re-audit now returns **0 issues**: no header/frame width mismatch, no collapsed text, no squashable fixed-size frames.

**Components page tidy:**
- Every set re-laid into a consistent grid (24px padding/gap); wide sets (Footer, Hero/Page, CTA, Signup) now run in a single row instead of a tall column — Footer 3742×2341, Hero/Page 2950×868, CTA 2614×451, Signup 2950×523.
- Seven sections — Navigation, Buttons, Cards, Content & Data, Page Blocks, Overlays, Footer — stacked with no overlaps. Navigation preview band widened to hold the resized Item/Link/Pill sets; the drawer demo moved beside the drawer set.
- 23 top-level components/sets (12 component sets holding 51 variants, 11 standalone components).

**Frame sizes after the pass:** Homepage 5366 / 5395 / 5234 / 6712 / 9070 · About 4433 / 4537 / 8146 · Our Story 5067 / 4983 / 9307 · Leadership 5159 / 4775 / 11536.

## 2026-12-10 (Leadership) — OpenCode (DeepSeek V4.1 Flash) — Leadership page, 1440 / 1024 / 390

**Ask:** build Leadership next, flowing right of Our Story.

**New component:** `Card / Leader` (Page Blocks) — Size=Desktop (373, 495 portrait) / Tablet (293, 388) / Mobile (358, 475). Gradient portrait with initials, then Name / Role / Bio props. Replaces nine hand-built cards.

**Frames** (y=0, after Our Story — 390):
| Frame | x | Height | Repo |
|---|---|---|---|
| Leadership — 1440 | 12,810 | 5,159 | 5,206 |
| Leadership — 1024 | 14,450 | 4,775 | 4,771 |
| Leadership — 390 | 15,674 | 11,536 | 11,717 |

Sections: page hero (photo + "The people behind the promise." + Board of Directors CTA) → intro on white (100/60 padding, H2 + 800px lead) → team grid on tint (3 columns at 1440/1024, 1 at 390, 40px gaps, 9 cards) → CTA banner on tint ("Decades of expertise behind every decision.") → footer signup → footer. New text styles: `Display/Leader Name`, `Label/Leader Role`, `Body/Leader Bio`, `Display/Leader Initials`, `Body/Leader Intro`, plus H2 1024/390 variants.

**Open:** initials portraits are placeholders (the repo has `img: null` for every member); leadership hero text starts 40px further left than the repo (`contentStyle paddingLeft: 40` is a component-internal padding we can't override per instance).

## 2026-12-10 (Our Story) — OpenCode (DeepSeek V4.1 Flash) — Our Story page, 1440 / 1024 / 390

**Ask:** build Our Story at 1440/1024/390 and flow it to the right of About.

**Frames** (same row, y=0, 200px gaps, after About — 390):
| Frame | x | Height | Repo |
|---|---|---|---|
| Our Story — 1440 | 9,356 | 5,067 | 5,181 |
| Our Story — 1024 | 10,996 | 4,983 | 4,929 |
| Our Story — 390 | 12,220 | 9,307 | 9,238 |

Sections: centered hero (eyebrow + "Our Story" 57.6/40.96/32 + 52ch lead) → Foundation split (accent italic H2 + 3 paragraphs on tint) → 4-up navy stats strip → centred timeline header + 7-milestone timeline (220×165 image, year, H3, body; 1px teal rail + 9px dots on desktop/tablet, stacked with no rail at 390) → Bayview navy split → centred Mission block on tint → CTA banner ("The people behind the promise.") → footer signup → footer.

**Notes:** 8 new images imported (lighthouse, couple-walking, hero-beach-couple, four, family-celebrating, ambest, family, AdobeStock Bayview). New text styles: `Display/Story H1` (+1024/390 variants), `Display/Story H3`, `Body/Story`, `Body/Timeline`, `Label/Year`, `Label/Stat`, `Display/Story Stat` (+30px 390 variant). Stray build nodes removed; 11 frames, no overlaps.

**Open:** 390 stat cells are shorter than the repo (173 vs 261); timeline runs ~6% short at 1440/1024 (body wrap); CTA at 390 is ~50px taller.

**Fix:** the About — 1024 and Our Story — 1024 header instances were still 390px wide inside the 1024 frames (they read as a narrow compact header). All headers on the Design page are now resized to their frame width; About — 1024 shows the full-width compact header with the hamburger at the right edge.

## 2026-12-09 (About) — OpenCode (DeepSeek V4.1 Flash) — About page + page blocks

**Ask:** do the About page at 1440 / 1024 / 390 only, and use components where needed (this three-width convention applies to all remaining pages).

**New components (`Page Blocks` section):**
- `Hero / Page` — Size=Desktop (1440×820, card 1400×800) / Tablet (1024×600, 984×580) / Mobile (390×540, 350×520). Photo card + navy scrim + white shaper; props `Eyebrow`, `Title`, `Subtitle`; CTA label overrides on the nested Button; image is a fill override on the Card.
- `CTA / Banner` — Desktop / Tablet / Mobile; props `Eyebrow`, `Title`, `Body`.
- `Footer / Signup` — Desktop (2-col) / Tablet (2-col) / Mobile (stacked) navy newsletter band for inner pages.
- `Note / AM Best` — Desktop 800 / Tablet 800 / Mobile 310 disclosure pill, `Text` property.

**About pages** (continue the same row to the right of Homepage — 200px gaps, y=0):
| Frame | x | Height | Repo |
|---|---|---|---|
| About — 1440 | 5,902 | 4,433 | 4,533 |
| About — 1024 | 7,542 | 4,537 | 4,608 |
| About — 390 | 8,766 | 8,146 | 8,374 |

Sections: header → page hero (shaper) → Why Oceanview check card + photo → two check cards → trusted partner → financial strength → CTA banner → A.M. Best note → footer signup → footer. Checklist cards stay inline (mixed bold-lead + body styling per item) — the rest are component instances.

**Loose ends:** checklist card heights run ~30–60px short of the repo at 1440/1024 (PP Mori wrapping); CTA banner is ~70px taller at 1024/390; About 390 hero title wraps one word earlier than the browser. New images imported: hero-golf-men, two-men-lunch, couple-tablet, adobestock (About assets).

**Follow-up:** global footer disclaimer set to white at 100% opacity in all four `Footer` variants (was 42%), so every page inherits it. Also restored the footer social buttons to 44×44 after a layout pass had squashed the instances to 44×15.

## 2026-12-09 (last) — OpenCode (DeepSeek V4.1 Flash) — 768 frame, drawer states, overlay

**Ask:** drawer expanded state + overlay, and a 768 tablet frame.

**Done (Figma):**
- **768 breakpoint** — `Homepage — 768` (768×6,712 vs repo 6,726). Compact header, 728×580 hero with new `Display/Hero 768` (30.72), 2×2 stats (352 cells, 22px values), every grid stacked at 704, 704-wide cards, rates panel 355 copy + button, single-column newsletter. New `Footer` variant `Size=768` (2-column grid at 340/340, 44px link rows, 1,149 tall).
- **Drawer states** — `Navigation / Drawer` is now a set: `State=Closed` (964) and `State=Expanded` (964) with the Products submenu open (Fixed Annuities / Fixed Indexed Annuities groups, five product links), chevron flipped up. Height stays 964 so the CTAs still pin to the bottom.
- **Overlay demo** — `Drawer — open (390)`: 390×844 viewport, 50% black scrim, drawer instance at 320×844 on the right.
- Components page: 6 sections, 16 components/sets; 37 text styles, 97 variables, 3 effect styles; zero overlaps.

**Loose ends:** 768 footer is 1,149 vs 1,278 (link-section row heights differ); 768 audience cards +62 (body wraps one line more); drawer expanded keeps a fixed 964 height rather than hugging its content.

**Follow-up:** Design page frames rearranged left→right by descending width (1440 → 1280 → 1024 → 768 → 390) at y=0 with 200px gaps; layers panel order matches the canvas. No overlaps.

## 2026-12-09 (final) — OpenCode (DeepSeek V4.1 Flash) — 1280 breakpoint, footer + drawer components

**Ask:** add the 1280 breakpoint and componentise the footer / nav drawer.

**Done (Figma):**
- **1280 breakpoint** — `Homepage — 1280` (1280×5,395 vs repo 5,444). Uses a new `Navigation / Header Narrow` (11.5px nav, 10px padding, 2px gaps, 4px pill wrappers) built from `Size=Narrow` variants added to `Navigation / Item` and `Navigation / Link`, plus `Navigation / Audience Pill Narrow`. Hero 1240×800 with new 51.2/15.36 type styles, 4-up stats (30.72 values, 260 cells), 1,040 container, 510 cards, 334 resource cards, 640 copy in the rates panel, 472/520 newsletter columns. Footer reuses the Desktop variant resized to 1280.
- **Footer component** — the three footers became `Footer` variants `Size=Desktop / Tablet / Mobile` (733 / 742 / 2,293). All four homepage frames now use instances; heights unchanged.
- **Drawer component** — `Navigation / Drawer` (320×964): dark logo (new navy logo asset), close, five nav rows with chevrons + dividers, audience pills pinned to the bottom by a flex spacer. Lives in a new `Overlays` section.
- Components page is now six sections — Navigation, Buttons, Cards, Content & Data, Footer, Overlays — with no overlaps: 15 components/sets.
- New text styles: `Label/UI Nav Narrow`, `Display/Hero 1280`, `Body/Hero 1280`, `Display/Stat 1280`, `Label/UI Drawer`.

**Loose ends:** 1280 Resources is 651 vs 693 (resource card titles wrap to one line less at 334px). Drawer is the open state only (no expanded-section or overlay variant). Footer variants are fixed-width per breakpoint (they are instances at their native width).

## 2026-12-09 (later still) — OpenCode (DeepSeek V4.1 Flash) — Stats variants + Tokens specimen

**Ask:** turn the stats into size variants and add the Tokens specimen sheet.

**Done (Figma):**
- `Stats / Item` is now a component set with `Size=Desktop` (300, 36/40 pad, 34px value), `Size=Tablet` (480, 28/30.72, 24.576px) and `Size=Mobile` (358, 22px bottom pad, 22px value). The tablet 2×2 grid and the mobile 1-column list are instances now, not inline frames; mobile cells 2–4 are wrapped in a frame that carries the 10% top divider and the 22px gap.
- `Tokens` page has a full specimen sheet (`Foundations — Tokens`, 1440×5,079): cover, colour primitives (6-up swatches, bound to the variables), semantic swatches with hex + CSS var, all 31 text styles with size/line-height/tracking/family and a live sample, the 10 spacing steps as bars, 5 radius tiles, layout tokens, and the 3 elevation styles on cards.
- Fixed two clipped footnote pills found during the check (tablet 552px, mobile 278px inner width).

**Loose ends:** the specimen is a static sheet (no auto-update if tokens change — it reads the variables at build time). Tablet Why +32, mobile Resources −74 / newsletter −40 / footer −89 remain font-metric wrap differences.

## 2026-12-09 (later) — OpenCode (DeepSeek V4.1 Flash) — Desktop QA, component cleanup, tablet + mobile

**Request:** check desktop against the repo, make it right, then do mobile and tablet; clean up the component library.

**Desktop QA (compared Figma export vs Playwright render at 1440, section by section):**
- Hero: eyebrow now has the 18px rule + 8px gap; title accent is teal-300 on "the retirement ahead.".
- Section eyebrows: all now include the rule; fixed wrong labels (Resources "RETIREMENT RESOURCES", Rates "CURRENT RATES", Why "WHY OCEANVIEW").
- Accents: audience and "focused" now teal-600 (light-surface) not teal-300.
- Stats: values wrap like the repo, 4 equal 185px cells with 10% navy left dividers, footnote pill.
- Product cards: italic 19px subhead, body 0.72 opacity; ghost buttons restored; cards equalised (334/261/213) with the CTA pinned to the bottom via a flex spacer.
- Resource cards: 15/24 body, 15/600 link; sections 700/740/664/674/384/284/733 vs repo 694/739/661/670/382/283/735 (total 5366 vs 5349).
- Footer: 1152 grid (236 + 4×197, 32 gap), logo 165×43, 13/21.45 blurb, legal row, 732 vs 735.
- Paint bindings: bound 81 previously-unbound fills/strokes to the Primitives variables by exact colour match.

**Component cleanup:** variant sets un-stacked into grids (Nav Item 290×80, Nav Link 220×78, Button 495×194, Eyebrow 724×64); page reorganised into four named sections — Navigation, Buttons, Cards, Content & Data — with zero overlaps/overflow; navy preview bands behind white-on-dark components; descriptions on all 14 components.

**Responsive frames (same Design page):**
- `Homepage — 1024` (5234 vs repo 5187): compact header, hero 580 card, stats 2×2 (480 cells), 470 cards, 308 resource cards, footer 195/163 columns.
- `Homepage — 390` (9070 vs repo 9233): hero 350×520 with stacked full-width buttons, single-column stats (22px values), all grids stacked 358, stacked rates panel, stacked signup form, footer 1 column with 44px link rows.

**Decisions:** tablet/mobile headings keep the desktop sizes (56 / 43.2) because that is what the repo renders; only hero title and stat values scale. Stats were built inline for tablet/mobile (the component is desktop-sized); cards/pillars are instances resized to each grid width with FILL text so they reflow.

**Loose ends:** tablet Why +32 and mobile Resources −74 / newsletter −40 / footer −89 are font-metric wrap differences (PP Mori/PP Editorial in Figma). Stats for tablet/mobile are not components yet. `Tokens` page still has no specimen sheet.

## 2026-12-09 — OpenCode (DeepSeek V4.1 Flash) — Figma master file: tokens, components, homepage

**Request:** turn the `OceanView Master` Figma file (`YWbg8kcKxOgiI0BetMlCyq`) into a master design file with components and tokens, starting with the homepage.

**Done (Figma only — no repo code changed):**
- Foundations: fixed `Layout/container` 1600→1440 and `gutter` 120→40 to match `tokens.css`; added `fz/eyebrow`; created 22 text styles (`Display/Hero`, `Display/H2`, `Display/Card…`, `Body/Lead`, `Body/Base`, `Body/Pillar`, `Body/Legal`, `Label/UI Nav`, `Label/UI Button`, `Label/Footer Heading`, …) and 3 effect styles (`Elevation/Card`, `Cover`, `Button`). Existing variables (Primitives 35, Semantic 15, Typography 26, Spacing 10, Radius 5, Layout 6) reused, not duplicated.
- Components page: `Brand / Logo`, `Navigation / Item` (State), `Navigation / Link` (State), `Navigation / Audience Pill`, `Navigation / Header`, `Button / Pill` (Style × Size), `Card / Audience`, `Card / Product`, `Card / Resource`, `Content / Eyebrow` (Tone), `Content / Pillar`, `Content / Text Link`, `Stats / Item`. All use variable-bound paints/radii and the text styles; header/tab labels exposed as component properties.
- Design page (`1:588`): `Homepage — 1440` (1440×5358) built from those instances — header, hero (image + 85° navy scrim), stats + A.M. Best footnote, audience cards, product cards, pillars, resources, rates CTA, newsletter form, footer. Reference: repo `HomeV2Page.jsx`/`Footer.jsx` at 1440 (repo page is 5349px).

**Decisions:** build the homepage from the repo implementation (the Figma `Design` page was empty; `Archive` holds a 1571px capture of the live site). Match repo metrics exactly where measured (nav 109/140/209/128/74 + pills 122/153, buttons 260/164, cards 590/388, sections 694/739/661/670/382/283, footer 732).

**Loose ends:**
- `Tokens` page is still empty — no specimen sheet yet.
- Component library is local only; publishing needs the Figma UI.
- Product card heights differ slightly from the repo (304/331 vs 333) because PP Mori wraps differently in Figma.
- Only the desktop 1440 frame exists; no 1280/1024/390 variants.

## 2026-12-08 — Claude Code (Haiku 5.5) — Wrap-up: Horizon, hero H1, product hero layout

**Request:** finish Horizon MYGA style parity; sitewide hero H1 rule; close the product hero layout gaps; keep the PR description current.

**Done (branch homepage-ambest-disclosure, pushed through e02ae5d):**
- Horizon MYGA: style hooks (riders titles, disclaimer, rate note) and the tracked hero image (42ef826). Comparison at 1440 and 390: 90 matched; only the sidebar active state differs (artifact, left).
- Hero H1 weight 400, upright accents, sitewide. AGENTS.md (CLAUDE.md symlink) rows updated (b2e7183). Local-only: scoped 400 rule for /disclaimers-2/ and /fia-sales-tools/ (local theme file, not in repo).
- Product hero layout: mobile card top-anchored and content-sized; per-page CapLock padding 58px; mobile CTA gap 24px (34157da). LevelCap desktop title margin 14px, scoped (e02ae5d).
- PR #2 description updated for each step.

**Decisions:** hero H1 400 / no italics sitewide (user). Rate figures stay out pending compliance.

**Loose ends:**
- Rate figures: unverified; compliance sign-off needed before merge.
- Desktop heroes on Sky, CurrentRate, Harbourview FIA and CapLock not measured against local (mobile only).
- Sidebar active-state difference on product pages (artifact, not fixed).
- ProtectionForWhatsNextPage.jsx side-tab findings (L362, L407, L412) predate this work; left standing.
- Local theme CSS edits (oceanview-wpbakery.css) are not in the repo and not part of any SFTP promote.

## 2026-12-08 — Claude Code (Haiku 5.5) — Product detail pages: shared styles to local

**Request:** match the six product detail pages (HVM, Sky HVM, CurrentRate, HFIA, CapLock, LevelCap) to local WP, starting with shared styles, then the 390px check, then the Harbourview FIA breakdown and page-specific fixes.

**Done:**
- `ProductDetailPage.jsx`: shared-style pass (stats, badges, tabs, links, download rows, table headers).
- `tokens.css`: product-only mobile fixes for sidebar pills, stat values and strategy tabs; new classes `pdt-stat-value`, `pdt-strategy-tab`.
- Mismatched text groups, 1440: HVM 20, Sky 14, CR 24, HFIA 32, CapLock 14, LevelCap 23. 390: HVM 21, Sky 15, CR 27, HFIA 33, CapLock 19, LevelCap 27.

**Decisions:** kept rate values as local and unverified; left shared components (PageHero, CTABanner, strategy link renderer) untouched pending a decision.

**Loose ends:** strategy link line-height 29px (shared renderer); rate-tab default term (repo first, local "7-Year"); LevelCap 30px line-height; disclaimer and MVA copy (compliance).

## 2026-12-08 — Claude Code (Haiku 5.5) — Local WP + prototype health check

**Request:** get the local WP site and the React prototype into a known-good state without breaking anything.

**Done:**
- Backups (outside the repo): `~/Developer/oceanview-backups/2026-12-08/` — repo tracked-change patch, untracked-files tarball, full copy of the local theme, original `ninjapopups.js`, original `www.conf.hbs`, baseline screenshots and `report.json`, and an upstream bug report.
- Prototype: `npm run build` passes. All 72 hash routes load with no console errors.
- Baseline captured: 10 main pages × 1440/390 px on prototype and local WP (40 screenshots).
- Local WP Professionals page: jQuery `Syntax error, unrecognized expression: #` traced to Ninja Popups `snp_resp()` (`arscode-ninja-popups` 4.7.5). Fixed locally with `if (popup !== undefined && popup !== '')`. The page's audience gate (popup 2221) is intentional and stays.
- Upstream bug report written (not sent): `~/Developer/oceanview-backups/2026-12-08/ninja-popups-bug-report.md`.

**Local WP homepage — A.M. Best footnote added (same session):**
- Added the footnote (`id="home-rating-disclosure"`, wording copied from `HomeV2Page.jsx`) directly under the stats row on the local homepage, post ID 6 (`page_on_front`). Placement follows `StatsStrip.jsx`. The asterisk on "Rated by AM Best*" was already there.
- Written straight to the local DB (`local`, `wp_posts`). Pre-change content saved at `~/Developer/oceanview-backups/2026-12-08/home-post-6-content.html`. Verified on `https://oceanview.local/`. Local only; nothing pushed to staging or prod.

**Repo homepage matched to local WP (same session):**
- Typography, spacing, and newsletter form now follow the local WP homepage at 1440px. Changes are scoped to `.home-v2-page` in `tokens.css` and `HomeV2Page.jsx`. Shared components only gained optional props with unchanged defaults (`StatsStrip.footnoteBottomPad`, `CTABanner.headingStyle` / `accentStyle`).
- Section positions now match within about 10px per section. Still different: eyebrow size, text-link arrow glyph, hero ~8px taller on WP, newsletter form ~40px higher than WP.
- Local WP: a bad DB write briefly put literal `\n` text into the homepage. Restored from revision 9090 and re-applied the footnote. Lesson: read WP post content with `HEX()` or a non-batch mysql mode, never `-B`.

**Decisions:**
- Did not remove the Professionals audience popup; it is a compliance gate.
- Tried a PHP-FPM `OBJC_DISABLE_INITIALIZE_FORK_SAFETY` workaround for local 502s on `admin-ajax.php`. It did not reach the workers, so it was reverted from `www.conf.hbs`.

**Loose ends:**
- Local-only: `admin-ajax.php` returns 502 because the local PHP-FPM workers abort (`SIGABRT`) on macOS fork safety. Not a theme or plugin bug; not seen on staging or prod.
- Local-only: a 404 on every page for `cdn.acsbapp.com` config for `oceanview.local` (accessibility widget, unregistered domain).
- The Ninja Popups fix lives only in the local plugin file. A plugin update will overwrite it until the upstream fix ships.
- Repo working tree unchanged this session (still 12 modified and the untracked files from earlier work). No commits, no WPE pushes.

## 2026-12-08 — Claude Code (Haiku 5.5) — Homepage A.M. Best disclosure

**Request:** add the A.M. Best rating disclosure under the homepage trust strip.

**Changes:**
- `StatsStrip.jsx`: optional `footnote` and `footnoteId` props render a centered 13px note under the stats grid. Other callers are unchanged.
- `StatsStrip.jsx` footnote is now a pill: `--ov-surface-tint` background, 24px radius, 12px 24px padding (first tried 6px, too tight per Matt's screenshot; now 12px 24px per Matt — "6pc" was set aside).
- `HomeV2Page.jsx`: passes the disclosure text as supplied. Trust-strip label changed from "AM Best" to "A.M. Best" to match the disclosure. `HomePage.jsx` is untouched.

**Verified:** `npm run build` passes. Playwright at 1440 and 390 shows the note once, no horizontal overflow, no page errors.

**Loose ends:**
- The disclosure says "February, 11, 2026". The comma is kept as supplied; compliance should confirm the wording and that this is still the current rating (today is 2026-12-08).
- The asterisk is not yet a link to the note.
- The same claim appears on other pages (HomePage hero copy, partner and product pages); those are not updated.

## 2026-12-07 — Grok — LPL landing typography cleanup

**Request:** typography cleanup on `#lpl-landing` following design audit.

**Changes:** `.pm-page--lpl` CSS for `text-wrap`, tighter ch measure on long compliance copy, teal-700 eyebrows on light bands, launch fine-print size/contrast; partner shell micro labels 11px; nbsp copy fixes for stragglers in LevelCap launch + Harbourview rate qualifier.

**Verified:** `npm run build` passes.

## 2026-12-07 — Grok — Partner microsite touch targets

**Request:** fix touch targets on `#lpl-landing` (partner shell + footer).

**Changes:** `tokens.css` 44px min-height on pm-local nav/contact, region toggles, rate links, docs, featured CTAs, product/support links; footer link rows + social 44px at mobile.

**Verified:** `npm run build` passes; Playwright @390 shows no sub-44px height on main/footer controls.

## 2026-12-07 — opencode — Products hero: more breathing room, flat image bottom

**Request (Matt):** hero needs more top and bottom padding; remove the cut-out image and give it a flat bottom.

**Change (`PageHero.jsx`, `ProductsPage.jsx`):**
- `PageHero` gained optional `flat` and `padding` props. Default behaviour is unchanged (`flat={false}`, `padding="20px 0 0"`), so other inner pages are untouched.
- Products passes `flat` + `padding="40px 0"`: the white curved `HeroShaper` is no longer rendered, and the hero section now has 40px above and below the card.
- Card height and border radius are unchanged; the bottom is now a straight image edge with the existing rounded card corners.

**Verified:** `npm run build` passes. At 1440/1280/1024/390 the hero computes `40px` top and bottom padding, `.ov-hero-shaper` count is 0, and the page has no new overflow. Pre-existing at 1024: the footer signup row is 538px wide and pushes document `scrollWidth` to 1050 — unrelated to this change.

**Open:** HomeV2 still uses the curved shaper; apply the same `flat` treatment there if Matt wants the new pages to match.

## 2026-12-04 — opencode — LPL LevelCap addition (prototype + Figma)

**Request (Matt):** add the LevelCap FIA content from `docs/Oceanview LPL Landing Page LevelCap addition red copy.docx` to the LPL landing page Figma board before the push.

**Prototype (`src/components/LPLLandingPage.jsx`, `PartnerMicrosite.jsx`, `src/styles/tokens.css`):**
- Hero paragraph → LevelCap version.
- New `launch` band immediately below the hero: eyebrow, "Introducing Oceanview LevelCap™ FIA", "Your cap. Your term. Unchanged.", body, "Compare more than today's cap.", CTA, disclosure.
- Rates: new intro + LevelCap rate card first (three cards total).
- Products: "Three products…" + LevelCap story first, with "What stays the same. What can change." support block.
- Resources: "Compare More Than Today's Cap." featured card + LevelCap resource column.
- Support: intro, sales-desk copy, closing line.
- `PartnerMicrosite` gained optional `launch` and `product.support`; `.pm-launch*` / `.pm-product__note*` styles; `.pm-featured` became auto-fit; `.pm-rate-grid` already 3-up.
- **Withheld by the handoff's own rule:** 9.60% / 9.55% callouts and the effective-date sentence (optional pending rate confirmation). LevelCap National/CA rate-sheet links point at `#client-resources?tab=rates` until approved PDFs exist.
- Verified at 1440 / 1280 / 1024 / 768 / 390: no horizontal scroll, no clipped text, no console errors.

**Figma (`new pages`, `9001:32`):**
- Matt imported the updated page into Page 18 (`9517:32`); the 1440 capture is `9517:644` (1440×7483, 212 editable text layers).
- Adopted it as `LPL — LevelCap 2026-12-04` in section ① (`9383:14970`) at the old LPL slot; section resized to 4820×7883. Old `LPL — REV2 2026-10-29` moved to ⑥ SUPERSEDED and renamed; ⑥ resized to 4720×6758.
- **Import defects fixed:** removed the Figma browser-extension toolbar overlay; changed the resources featured grid from 4 to 3 columns (cards were 287px and clipping their body copy); removed hard line breaks in card 1 so it reflows at 336px; aligned the three card bodies/links.
- **Mobile 390:** rebuilt `LPL — 390 — LevelCap 2026-12-04` (`9517:1473`, 390×13435) from the DOM extractor with PP fonts via Desktop Bridge; removed the captured menu overlay and hidden desktop nav text. Section ③ resized to 1770×13835; old mobile artboard moved to Page 18 and marked superseded.
- Verified 0 top-level overlaps.

**Open:** LevelCap National/CA rate-sheet PDFs; Conversation Guide asset; rate callouts/effective date pending approval; Compliance sign-off.

**Method learned:** the official Figma MCP plugin has **no PP Editorial New / PP Mori** (loadFontAsync fails); the Desktop Bridge plugin (figma-console) does. Page 18 imports are HTML→Figma captures — expect hidden overlays, 4-col grids and hard line breaks.

**Follow-up 2026-12-07 — hero image:** the prototype/Figma heroes used `hero-beach-couple.jpg` (grey beach walk) while the live staging page uses the sailor couple (warm sunset). Downloaded `gen-x-cacuasian-couple-sitting-on-sail-boat-retirement-options-FIA-sm.webp` → `public/assets/lpl-hero-couple.webp`, pointed `hero.image` at it, and replaced the image fills on both Figma artboards (desktop `9517:735`, mobile `9517:1505`). Uploading with `upload_assets`'s `nodeIds` did **not** change the fills; upload once, read the hash, then set `fills` via `use_figma`.

**Follow-up 2026-12-07 — LPL hero design pass:** LPL-only refinement scoped with `.pm-page--lpl` so Cetera keeps its approved hero. Title `clamp(32px, 3.3vw, 46px)`, lede 16px/1.65 at 56ch, rhythm 14px eyebrow→title, 14px title→body, 24px body→CTAs, column gap 56. Image 4:3 on desktop (542×406 at 1440), 16:9 at ≤1024 (960×540), 3:2 at ≤720 (358×239), with a soft offset gradient frame + shadow that is disabled once the hero stacks. Text leads the image at ≤1024 (order 0). Verified 1440/1024/768/390, no horizontal scroll; Cetera hero unchanged (36px title, 490×306 image at 1440).

**Follow-up 2026-12-07 — hero max-height removed:** the prototype capped the hero image (`max-height: 320/240/150px` + `21/9` on mobile), which cropped the mobile photo to 150px. Staging has **no** max-height and uses a 16/10 ratio at every width (measured 1440 490×306, 1280 490×306, 1024 960×600, 768 704×440, 390 358×224). Removed all three caps and the 21/9 override. Figma mobile `9517:1505` resized 150→224 and everything below shifted +74; frame 13435→13509, section ③ 13835→13909.

## 2026-10-31 — opencode — Figma: revised pages rebuilt as native artboards

**Request (Matt):** "use this page and organize it the pages asked to be revised first" — page `✅ DEV New` (`8014:2`) — then "update everything needed". Follow-up: "i need everything that we have done that is new or revised here [page `new pages`, `9001:32`] and replace what is revised".

**`new pages` (`9001:32`) is now the live inventory.** Section ① `9383:14970` **REVISED 2026-10-29** sits above the page row and holds the three rebuilt artboards (Cetera, LPL REV2, Professional Blog) with labels. The stale June `LPL` (`9006:2280`) and `blog` (`9381:1809`) were pulled out of the row into `SUPERSEDED — June 2026 LPL + blog artboards` (`9388:21258`) below it; Renewal Rates moved into the freed slot. Zero overlapping nodes.

**`✅ DEV New` (`8014:2`)** keeps ②–⑥ (1440 page row, 2026 sections, June captures, June partner superseded group) plus a pointer note at the top. Section ① moved wholesale to `new pages`.

**Follow-up ("do it") — added the missing pages and mobile:** section ② `9389:21261` **Products** `9389:22445` (1440×6810 — option-5 category pills + product tabs, previously absent) and **Home** `9389:22838` (1440×5428); section ③ `9390:23036` **MOBILE 390** for Cetera `9390:23037`, LPL `9390:23465`, Professional Blog `9390:23797` (the board had zero mobile artboards). Board order is now ① desktop partners → ② new pages → ③ mobile → page row → superseded, no overlaps. Two extractor fixes came out of it: CSS `linear-gradient` scrims now become `GRADIENT_LINEAR` fills (Figma requires `a` on every stop colour, otherwise it throws and the layer silently vanishes), and `background-image: url(...)` layers become image ops with `/noise/i` textures skipped. **Follow-up 2 — layer organization:** the board is now exactly six top-level layers, panel order matching canvas order (① top → ⑥ bottom, 500px gaps): ① REVISED desktop partners → ② Products + Home → ③ MOBILE 390 → ④ `9390:23982` **PAGE ARTBOARDS** (all 14 June captures pulled into one section as a two-row grid — 6 product pages, then 8 resources/audience, with row labels) → ⑤ `9390:23986` **2026 SECTIONS** (the three comparison/Compliance sections nested inside one section) → ⑥ SUPERSEDED. Duplicate brochure captures renamed `(1 of 4)`…`(4 of 4)`. Verified 0 overlaps at top level, inside each section, and no child overflowing its section.

Contact deferred until its tab scope is confirmed; the 11 remaining June captures left alone.

**Organized `✅ DEV New`:** ① `9383:14970` **REVIEW FIRST** (cream) = the three revised artboards + labels · ② `9383:15704` 1440 page artboards in one row · ③ `9383:15705` 2026 sections · ④ `9383:15706` / ⑤ `9383:15707` June captures · ⑥ `9388:21253` **SUPERSEDED** (the three June partner artboards, renamed `[superseded 2026-10-29]`).

**Built (native, editable — no screenshots):**

| Artboard | Node | Size |
|---|---|---|
| `Cetera — 2026-10-29` | `9388:20285` | 1440×6557 |
| `LPL — REV2 2026-10-29` | `9388:20717` | 1440×6398 |
| `Professional Blog — 2026-10-29` | `9388:21057` | 1440×4184 |

**Method:** Playwright dumps the live `#app` DOM to ops JSON (rects, **per-line** text runs, images, SVGs) at 1440px → one `figma_execute` call builds each frame. Per-line runs are what fixed the mixed-style headings (`<em>` in `h1`/`h3`) that previously drew on top of the plain text; 4px width slack + `textAutoResize='NONE'` stops any rewrap from overlapping the block below.

**Other fixes found in QA:** `A`/`BUTTON` must not be flattened as inline text (it swallowed the outline pills), `var(--ov-*)` has to be resolved inside SVG markup or icons render invisible, and 1px thin rects (eyebrow dashes, dividers, link underlines) need their own rule — an area threshold silently dropped them all.

**Images:** the plugin can't `fetch` the repo or localhost, so artboards reuse existing file hashes — `hero-couple.jpg`→`7fbeb89b…`, `family.png`→`d6290a8a…`, `older-couple-1.png`→`0adf505f…`, `couple-walking.png`→`307abb8f…`, `hero-beach-couple.jpg`→`e11db662…`, logo→`cb451f96…`; blog post images were read off the old `blog` artboard by post title.

**Verified:** frame exports at 1440 compared band-by-band with Playwright full-page captures (hero, rate cards, product stories, resources, AM Best, support, final band, disclosures, footer). No numeric rate tables anywhere — still withheld pending channel-approved sources. LPL footer has no newsletter block; blog keeps it.

**Open:** unchanged — Cetera/LPL rate values, effective dates and National/CA PDFs unapproved; Simplicity wholesaler map URL provisional; `#horizon-myga` wording unverified; Compliance sign-off on LPL/Cetera policy-form and rating disclosures.

## 2026-10-31 — opencode — LPL REV2 copy pass

**Request (Matt):** the full `Oceanview_LPL_Microsite_Staging_Refinement_Copy_Design_Handoff_REV2.docx` text arrived; "the designs are already there" — refine the LPL page to it exactly rather than build new Figma frames.

**Done — REV2 is a refinement, not a redesign:**

| Area | Change |
|---|---|
| Utility bar | FOR LPL FINANCIAL PROFESSIONALS / DISTRIBUTED BY SIMPLICITY + `855-805-7684` + **Find Your Wholesaler** |
| Hero | Single REV2 paragraph, no extra product line; hero 497 → **402px**, rates top 665 → **570px** @1440 (831 @390) |
| Rates | "Special fixed strategy rates: Contract Year 1 only" / "Guaranteed interest rates for the selected initial guarantee period"; both qualifiers and the closing line replaced with REV2 wording |
| Products | "Two products. Different roles in the conversation."; FIA + Horizon copy verbatim, Horizon gets two body paragraphs; CTAs → Explore Current FIA/Horizon Rates, View Horizon MYGA Details |
| Resources | Advisor-facing Financial Strength copy + "application forms and guidance through Simplicity" |
| Why Oceanview | Eyebrow changed; REV2 body + REV2 rating qualifier |
| Support | "Have a case in mind? Start with Simplicity." + REV2 body/closing + Find Your Simplicity Wholesaler |
| Disclosures | Both REV2 paragraphs verbatim + LPL-specific Compliance disclosures still to be added |

**Still withheld by requirement:** no numeric rate tables, no term asserted (FIA 5/7/10 and Horizon 3/5/7/10 all need live-availability confirmation), no Horizon band rate without a named band and rider election. October 7 FIA analysis stays historical.

**Shell:** `PartnerMicrosite` gained optional `hero.productsLine` / `hero.contactLine`, `utility.link`, `product.paragraphs[]`, `support.closing` — Cetera unaffected.

**Verified:** `npm run build` passes; 1440 + 390, no overflow, zero numeric tables on either partner page.

**Open:** corrected Rates That Keep Pace PDF (Sept version's outdated Vermont restriction); Horizon Oct 13 specs vs Oct 28 rate-sheet premium-band/form-language reconciliation; `#horizon-myga` product-name/form/maturity wording; North Carolina new-business pause + platform state permissions; Product/Compliance sign-off on product explanations, guarantees, rider/liquidity language, rating text and disclosures.

## 2026-10-31 — opencode — Cetera + LPL microsite refinement + Professional Blog

**Request (Matt):** build Mae's 2026-10-29 staging refinement round for the Cetera and LPL microsites, plus the missed Professional Blog redesign. Target is **client staging review only**.

**Built (React prototype):**

| Area | Change |
|---|---|
| Shell | new `src/components/PartnerMicrosite.jsx` — local utility bar, compact hero, rate groups, product stories, resources, strength strip, support panels, final band, disclosures |
| Cetera | 3 rate groups, 3 product stories, **two** support panels (NFG + Cetera), resource/doc groups per product |
| LPL | REV2 scope: 2 rate groups, 2 product stories, **Simplicity only** support (`tel:+18558057684`) |
| Removed | John/Betty case study + consumer email signup on both pages; footer signup suppressed for `cetera-landing` / `lpl-landing` |
| Proof | generic proof replaced with Oceanview-only **AM Best A (Excellent), Stable, Feb 11 2026, third of 15** |
| Blog | `#professional-blog` surfaces the approved `#blog` design (`BlogPage`) with an `h1`; content + links untouched |
| CSS | `.pm-*` block appended to `src/styles/tokens.css` (1024/720/480 breakpoints) |

**Decision — rates withheld.** No channel-approved, effective-dated Cetera or LPL rate source exists, so every numeric table ships in a designed "published in the linked rate sheets" state. A row can be inserted (`term`, `rate`, `strategy`, `state`) without touching structure, but only when the number, effective date, PDF and qualifier arrive together.

**Verified:** `npm run build` passes; 1440 and 390 both pages — Cetera 3 groups / 3 products, LPL 2 / 2, no horizontal overflow, rates reachable inside the first mobile screen-and-a-bit, LPL shows no invented email.

**Docs:** `docs/CETERA_LPL_MICROSITE_HANDOFF_2026-10-29.md` — section order, module specs, hidden modules, **D1–D12 dependency/approval map**, WPBakery row mapping, analytics events, QA checklist, Professional Blog WP steps.

**Loose ends:** LPL REV2 `.docx` is not on this machine (built from the task-text B spec); no approved rate values/dates; Cetera National/CA + brochure/spec links are internal placeholders; LPL spec links internal; Simplicity map URL provisional; NFG logo missing from repo; compliance review of the final disclosure block outstanding. **No WP deployment performed.**

## 2026-10-24 — DeepSeek (OpenCode) — Rate inventory for Mikko / Mae

**Request (Matt):** give Mikko a list of every rate location across the site so he can copy them into one place for Mae to update.

**Done:** rewrote `docs/RATE_PAGES_INVENTORY.md` as a build+content handoff. It now has:

| Part | Contents |
|---|---|
| A | WordPress staging (A1–A13) + production TablePress (P1–P3) surfaces |
| B | All 11 React prototype surfaces (B1–B12) with exact file paths — Rates hub, Client Resources Rates tab, Products badges, Home card, 6 product blocks, comparison page, renewal campaign, newsroom, blog, partner landings, downloads, ticker |
| C | **Conflict table** — Harbourview 5-yr has four values (5.15/4.35/5.20/5.20); FIA caps, bands, product names and effective dates also disagree |
| D | Suggested `ov_rates` record for Mae + 6 shortcodes/blocks |
| E | P0/P1/P2 order + 7 acceptance tests |
| F | Surfaces that must stay dated snapshots (blog, newsroom, renewal stats, ticker) |
| G | 6 open questions |

**Key finding:** `ClientResourcesPage.jsx` (B2) carries a second full rate schedule that contradicts `ratesPage.js` (B1) — the 5.20% used on Products/Home is actually the **3-year Premier** rate, mislabelled 5-year. Also ~170 hardcoded values + 6 `X.XX%` placeholders.

**No code changes.** Open: client must pick the authoritative value set before Mikko copies anything.

## 2026-10-24 — DeepSeek (OpenCode) — Rates page redesign + rate-update audit

**Request (Matt):** `/rates/` must show rates for **all** products; Figma mockup + Mikko handoff. Plus: can rates be updated in one place, or individually? And is TablePress still used?

**Audit (public pages, 2026-10-24):**

| | Finding |
|---|---|
| Staging `/rates/` | 5 hand-built tables — Harbourview MYGA, CurrentRate MYGA, Sky Harbourview, Harbourview FIA, CapLock FIA. **Horizon MYGA and Topsider FIA missing.** |
| Staging other surfaces | `/how-oceanview-mygas-compare/` (3 weekly competitor tables). Product pages, `/renewal-rates/`, `/client-resources/` and home do **not** publish rate tables (home = ticker only). |
| Production `/rates/` | **TablePress is still active** — 10 tables across 5 tabs + effective dates + CA table + rate-sheet download. |
| Staging TablePress | **Absent** — no plugin, no `.tablepress` markup, no TablePress CSS/JS. |
| Answer | Rates are updated individually today (5–7 tables on `/rates/`, 3 on the comparison page, rate-sheet PDFs, inline figures). Recommended: one rates source + one shared renderer consumed everywhere. |

**Delivered:**

| Where | What |
|---|---|
| Prototype | `src/components/RatesPage.jsx` + `src/data/ratesPage.js`; route `#rates`. Sticky 7-product index, band tables (MYGA) and grouped strategy tables (FIA), quoted-at-application cards for Horizon/Topsider, navy "source of truth" band, disclosures. 6,783px at 1440; no overflow at 390; build passes. |
| Figma → **new pages** → section **"Rates page — 2026"** | Native frame **"Current Annuity Rates — redesign"** #9306:8489, 1440 × 6,209. |
| Figma comment | `1980091667` pinned to #9306:8489 — component guidance, missing-rate state, data-source recommendation, TablePress answer. **Mikko assignment still manual.** |
| Docs | `docs/RATE_PAGES_INVENTORY.md` — every staging + production page where rates appear, with URLs, plus the TablePress evidence and the single-source recommendation. |

**Open:** Horizon MYGA / Topsider FIA rates are not published anywhere — the mockup uses a request-rate state. Client must decide whether to publish them and supply values. Whether to restore TablePress on staging or move to a structured rates source is a decision for Mikko/client.

## 2026-10-24 — DeepSeek (OpenCode) — Compliance Corner redesign + Figma mockup

**Request (Matt):** staging `/newsroom/compliance-corner/` needs redesign + development; mockup in Figma, hand to Mikko.

**Found on staging:** broken two-column layout — an empty **"Press Releases"** left column, the description stranded mid-page, downloads as full-width stacked buttons, and only **9 issues** rendered. Production has **10** (staging is missing **Volume 3 Issue 1**).

**Delivered:**

| Where | What |
|---|---|
| Prototype | `src/components/ComplianceCornerPage.jsx` + `src/data/complianceCorner.js`; route `#compliance-corner` wired in `Page.jsx`. Hero (office photo) → intro + 3 cards → archive grouped by volume (10 issue cards, 3/2/1 cols) → navy "Looking for press releases?" CTA → footer. 4,080px at 1440; no overflow at 390; `npm run build` passes. |
| Figma → **new pages** → section **"Compliance Corner — 2026"** | Native frame **"Compliance Corner — redesign"** #9302:7994, 1440 × 3,677. Hero uses the real `faq-hero.jpg`, imported via `figma.createImage` (2.0MB) because the file didn't contain it. |
| Figma comment | `1980090317` pinned to #9302:7994 — staging defects, all 10 download URLs (incl. Salesforce links), date caveats, responsive breakpoints. **Mikko assignment still manual.** |

**Key detail:** archive keeps the production URLs — Vol 1 issues are `/wp-content/uploads/2025/04/...` PDFs; Vol 2 Issue 2 onward are Salesforce links that must not be re-hosted. Dates are only known for Vol 1 #1 (Aug 2021), #2 (Oct 2021) and Vol 2 #1 (Jun 2023); other cards say "PDF download".

## 2026-10-24 — DeepSeek (OpenCode) — "How Oceanview MYGAs Compare" redesign + Figma mockup

**Request (Matt):** staging `/how-oceanview-mygas-compare/` is thin/wrong and needs to match the production page; mockup in Figma, then hand to Mikko.

**Measured first:** staging = 2,825px tall with one generic **"MYGAs vs. CDs & Treasuries"** table. Production = 6,404px with the full weekly market comparison (2/3/4-year carrier tables from Annuity Rate Watch), AM Best context, six "How to Think About These Comparisons" checks, two advisor CTAs and a long disclosure block.

**Delivered:**

| Where | What |
|---|---|
| Prototype | `src/components/HowMygasComparePage.jsx` + `src/data/mygasCompare.js`; new unlisted route `#how-oceanview-mygas-compare` wired in `Page.jsx`. Content parity with production; new design system. Verified 1440 (5,961px) and 390 — no horizontal overflow; rate tables scroll inside a 760px min-width wrapper on mobile. `npm run build` passes. |
| Figma → **new pages** → section **"Rate comparison page — 2026"** (y 29315) | Native editable frame **"How Oceanview MYGAs Compare — redesign"** #9300:7606, 1440 × 5,608. Header/footer cloned from the Harbourview FIA page. Screenshot-checked hero, all three tables, considerations, next-step and disclosures. |
| Figma comment | `1980088628`, pinned to #9300:7606 — section inventory + dev notes (dynamic rate feed, column widths, mobile scroll, link targets). **Mikko assignment still manual.** |

**Design decisions:** Oceanview row is highlighted in each rate table (mint fill + semibold carrier) so the comparison reads at a glance; "as of" date is a chip; table header keeps the navy band. Sample rate values are the production Oct 19, 2026 data and must be treated as placeholder — the dev note says not to hardcode and to wire Annuity Rate Watch/an ACF repeater.

**Loose ends:** rates need a real data source; disclosure copy needs compliance sign-off; hero photo may be swapped for an approved meeting photo.

## 2026-10-24 — DeepSeek (OpenCode) — Comparison page mockups: Harbourview/CurrentRate MYGA + CapLock/Harbourview FIA

**Request (Matt, pre-push):** two product comparison pages from the copy drafts, as Figma mockups, then a comment assigned to Mikko for development.

**Delivered:**

| Where | What |
|---|---|
| Figma → **new pages** page → section **"Product comparison pages — 2026"** | Two native, editable 1440px frames: `Harbourview MYGA or CurrentRate MYGA? — Comparison` (#9298:1572, 11,857px) and `CapLock FIA or Harbourview FIA? — Comparison` (#9298:2182, 10,965px). Header/footer cloned from the Harbourview FIA page so chrome matches the file. Section is at y 17058, 3180px wide, no overlap with existing content. |
| Figma comments | Pinned comments posted on each frame: `1980087465` (MYGA) and `1980087467` (FIA), with section inventory + dev notes. **Mikko assignment still has to be clicked in Figma UI** — the comment API cannot create @mentions/assignments. |
| Prototype | `src/components/ComparisonPage.jsx` (data-driven template) + `src/data/comparisons.js` (copy verbatim from both docx drafts). New unlisted routes `#harbourview-currentrate-myga-comparison` and `#caplock-harbourview-fia-comparison` wired in `Page.jsx` (route set, title/description, switch). |

**Verified:** 1440 and 390 in the real browser — no horizontal overflow on either page (the shared `CTABanner` was fixed: its action group now wraps at ≤600px, which also removes the pre-existing 527px overflow on product pages). `npm run build` passes. Figma frames screenshot-checked section by section (hero, At a Glance, product split, navy clarify, sales CTA).

**Decisions:** used native Figma frames (not screenshot fills) to match the existing `new pages` convention and keep the mockup editable for Mikko. At a Glance is a 3-column 26/37/37 table; mobile note in the handoff comment says scroll or stack, never below 13px.

**Loose ends:**
- CurrentRate MYGA has **no prototype product page** — its "Explore / Product Resources" links currently point to `products` / `client-resources?tab=rates`. Final URL needs confirmation.
- The two pages are **not linked from Client Resources → Comparisons** yet (that tab still lists the old three comparison cards).
- The Figma Desktop Bridge manifest (`~/.figma-console-mcp/plugin/manifest.json`) was given `http://localhost:5173` + `http://127.0.0.1:5173` so the plugin could read the copy JSON; the temporary Vite CORS middleware and JSON file were removed afterwards.

## 2026-10-22 — Big Pickle — `/professionals/` "Important Information" now spans the page (prototype)

**Request (Mae → Matt):** "The only thing I don't love is the important information at the bottom. Can we make that spread across the page. It looks strange in the center like that." — https://oceanviewstg.wpengine.com/professionals/

**Measured the live page first (Playwright, 1440px):** the block renders at **620px, centered** (`margin: 0 290px`) inside a **1200px** content area. The cause is a deliberate rule in the theme sheet (line ~9432):

```css
.ov-prof-important-info { max-width: 620px; margin: 0 auto; }
```

Its own comment says it mirrors the Figma reference ("a narrow 620px reading column"), so this is a **client-approved change away from the Figma reference** — flagged in `.clinerules` so a later QA pass doesn't undo it.

**Decided with Matt:** **two columns across the full content width.** Heading spans the full width; the 12 disclosure paragraphs flow into two **576px** columns (48px gap, ~80 chars/line); one column ≤900px; mobile unchanged (already full width).

**Prototype change (done):**

| File | Change |
|---|---|
| `src/components/ProfessionalsPage.jsx` | Dropped `maxWidth: 860` on the container → standard `.ov-container` (1200px content at 1440). Paragraphs wrapped in `.ov-disclosure-columns`. Body type **13px → 14px / line-height 1.65** — now identical to WP's `.ov-pdt-detail-item__text`. |
| `src/styles/tokens.css` | New `.ov-disclosure-columns` — `column-count: 2`, `column-gap: 48px`, `break-inside: avoid` on children, 1 column ≤900px. |
| `docs/wpbakery/oceanview-wpbakery.css` | Same rule mirrored into the WPBakery package (repo-only file; not deployed). |

**Verified in the prototype** (dev server, `#professionals`): 1440px → columns **1200px** wide, **576px** each, **6 + 6** paragraphs, heading 1200px, body 14px / 23.1px (`#4A5568`), block height **568px** (was 1113px), **no horizontal overflow**. 1024px → 2 × 456px. 860px and 390px → single column, full width.

**Pre-existing, unrelated:** the prototype header's off-canvas drawer (`position: fixed`, `translateX(320px)`) overflows the viewport at 860–1024px (scrollWidth 1090). Confirmed by stashing this change and re-measuring — same numbers, so it is not from this work. Left alone (header work, not this page).

**⏳ WordPress side — see the next entry.** Staging still shows the 620px centred column. The CSS-only fix is prepared and **handed to the dev team for the WPE deploy** (not deployed from this session).

## 2026-10-22 — Big Pickle — WPE deploy of the `/professionals/` fix handed to the dev team

**Decision (Matt):** the WordPress Engine side is **dev's job now** — the agent side stops at a prepared, ready-to-append CSS file and a written handoff. Nothing was pushed to WPE from here, and the rotated SFTP password was not used.

**Verified against the live site (public GET, no credentials) before writing the handoff:**

| Check | Result |
|---|---|
| Live sheet | `wp-content/themes/oceanviewlife/oceanview-wpbakery.css` — **295,748 bytes** (unchanged since Phase 1) |
| Markup | `.ov-prof-important-info > .ov-pdt-section-head` + `.ov-pdt-card > .ov-pdt-card-inner > .ov-pdt-detail-item > p.ov-pdt-detail-item__text` — confirmed on `/professionals/` |
| Existing rule | `.ov-prof-important-info { max-width: 620px; margin: 0 auto; }` at line **9432**; `.ov-prof-important-info .ov-pdt-card-inner { padding: 16px 0 0; }` at 9441 — no `#content`-prefixed variant, so a plain override wins |
| Type | already **14px / 1.65 / #4A5568** on `.ov-pdt-detail-item__text` → **no type change needed** on WP (matches the prototype) |
| Scope | `.ov-prof-important-info` → **0 occurrences** on /individuals/, /downloads/, /client-resources/, /products/, /contact/, /about/ |

**Handoff artefacts (all in-repo, no secret, no credentials):**

| File | What it is |
|---|---|
| `docs/wpbakery/staging-patch/append-2026-10-22-professionals-disclosure.css` | **The block to append.** One file, CSS only. Append to the theme's `oceanview-wpbakery.css` — same target file as Phase 1, so it wins on source order; no PHP, no new enqueue, no DB change, no purge needed (`filemtime()` versions the file). |
| `docs/wpbakery/staging-patch/README.md` → **Step 4** | Full instructions, the measured target, checks (1440px / ≤900px) and rollback. |
| `docs/WP_DEV_PUNCHLIST.md` | New "Client-requested change" item under P2 + the file added to the repo reference table. |

**The block itself:**

```css
.ov-prof-important-info { max-width: none; margin: 0; }
.ov-prof-important-info .ov-pdt-card-inner { column-count: 2; column-gap: 48px; }
.ov-prof-important-info .ov-pdt-detail-item { break-inside: avoid; page-break-inside: avoid; }
@media (max-width: 900px) { .ov-prof-important-info .ov-pdt-card-inner { column-count: 1; } }
```

Every selector is prefixed with `.ov-prof-important-info` so the shared product-page classes are untouched. The live `.ov-pdt-card-inner` padding (`16px 0 0`) is kept — the override only adds column properties.

**Still true (unchanged):** the 620px column it replaces was deliberate and mirrored the Figma reference. This is a **client-approved move away from that reference** — flagged in `.clinerules` so a later QA pass does not undo it, and repeated in the punchlist.

**Not touched by this handoff:** the WPE staging credential rotation (password changed in the portal 2026-10-22, still unprobed from this machine), and Phase 2 WPBakery work (Products nav, Contact tabs, Blog grid, Home bands) — all still open.

## 2026-10-22 — Big Pickle — WPE staging credential rotated

**Done by Matt, in the WP Engine User Portal:** the `oceanviewstg` account password (SSH **and** SFTP share one credential) was changed. This closes the **"Security: rotate it"** note from the Phase 1 deploy, where the old password had been pasted into chat.

**Nothing in the repo changed — by design.** No password is committed or cached:

| Location | State |
|---|---|
| `docs/wpbakery/staging-patch/remote.sh` | Reads `$OV_PASS`, else line 1 of `~/.ov_sftp_pass`. No literal credential. |
| `~/.ov_sftp_pass` | **absent** — so `OV_PASS=… ./remote.sh …` is required per invocation |
| `.clinerules` / `AGENTS.md` | Reference the *mechanism* only (`OV_PASS`), no secret |

**Reusable one-liner for the next deploy** (keeps it out of shell history):

```bash
printf '%s' 'NEWPASS' > ~/.ov_sftp_pass && chmod 600 ~/.ov_sftp_pass
# then plain: ./remote.sh probe   /   get <remote> <local>   /   put <local> <remote>
```

**Loose end:** the new password has **not** been verified against staging from this machine (Matt chose to skip the `probe`). First deploy should start with `./remote.sh probe` — expected `RESULT=sftp` on port 2222, since SSH password auth was already refused (WPE SSH is publickey-only and this machine's key isn't authorised in the portal). If `probe` returns `sftp-denied`, the portal user is `oceanviewstg-matt` and the host is `oceanviewstg.sftp.wpengine.com:2222`.

## 2026-10-21 — Big Pickle — Session close: agent context updated

All agent-facing context refreshed to match what is actually live:

| File | Updated |
|---|---|
| `AGENTS.md` (+ `CLAUDE.md`, kept identical) | Phase table, **What is live on staging** table, **Deploying** recipe, **Traps**, **Production** reality, SFTP-vs-WPBakery split |
| `.clinerules` | Pickup line, full staging-state table, deploy driver, `#content` specificity trap, production warning, `Last Updated` |
| `LOCAL_OCEAN_WP_PLAN.md` (root) | Phase 1 live, prod caveat, deploy pointer |
| `docs/LOCAL_OCEAN_WP_PLAN.md` | 1.6 corrected to section eyebrow 11px; promote marked done with the verification numbers |
| `docs/WP_DEV_PUNCHLIST.md` | Track A = live on staging |
| `docs/DESIGN_QA_WP_HANDOFF.md` | Fix order marked live; hero type/eyebrow/hero-stack added; production warning |

**State for the next session:** Phase 1 is live on staging and verified. Open work is **Phase 2 (WPBakery)**: Products option-5 nav, Contact four tabs, Blog grid, Home bands (stats / Why-Oceanview link row / Current Rates). Plus the **G9** client decision (GF says "First Name" where the prototype says "Name"; last name no longer collected) and the **production strategy** — prod is the legacy site, so parity there is a DS migration, not a CSS append.

## 2026-10-21 — Big Pickle — Eyebrows were a size small (10px → 11px section)

**Reported:** an eyebrow that looked "super small". Audited rather than guessed — and the audit found nothing *broken*, but one thing *wrong*.

**Full sweep first:** all **84 pages** in the sitemap, every visible text element. The minimum font-size on every single page is **10px**, and the smallest element is always `.ov-eyebrow`. No element anywhere is below 9.5px, none is shrunk by a transform, and the six tabbed pages show no hidden-panel outliers. So nothing is "gone small" — the eyebrow is simply the smallest text on the site.

**But 10px is the wrong value for section eyebrows.** The theme pins every `.ov-eyebrow` to 10px / 1.4px tracking. That is the **hero** variant's value, taken from `Hero.jsx`'s inline style:

| variant | source | size |
|---|---|---|
| hero | `Hero.jsx` inline | **10px**, letter-spacing 1.4px |
| section | `common.jsx` `<Eyebrow>` | **11px**, letter-spacing **0.1em** (=1.1px) |

So the earlier "eyebrow = 10px" figure in the handoff had been measured off the hero and then applied to every eyebrow on the site.

**Fix** (appended to the Design QA block): section eyebrows to **11px / 0.1em / line-height 1.6**, hero pinned back to **10px / 1.4px / 16px**.

**One trap worth recording:** a bare `.ov-eyebrow { font-size: 11px !important }` silently lost. The sheet carries `#content .ov-eyebrow { font-size: 10px !important }`, which outranks a single class — the override needs the `#content` prefix too. Symptom was a partial application: letter-spacing changed while font-size did not, which is what gave it away.

**Also deployed with this** (edited earlier, never pushed): the `/individuals/` 630px intro fix — those blocks sit inside an anchor div (`#current-rates`, for the menu jump) so the `> .ov-h2` rule never matched, leaving one headline at 1200px. Added an anchor-div variant using the `~` sibling combinator.

**Verified on staging:** hero eyebrow **10px/1.4/16**, section **11px/1.1/17.6** on home, products and about; `/individuals/` intros now **630 / 630 / 630 / 630** (the newsletter banner stays 552, it is a different component); 7-page chrome sweep still 73/73 scrolled with no overflow. Sheet now **295,748 bytes**, re-downloaded and byte-identical.

**Docs corrected** where they repeated "eyebrow 10px": `AGENTS.md`, `.clinerules`, `DESIGN_QA_WP_HANDOFF.md` (G5), `LOCAL_OCEAN_WP_PLAN.md`. Also noted that `--ov-fz-eyebrow: 16px` in tokens.css is **unused** — no component renders 16px, so it must not be wired up.

## 2026-10-21 — Big Pickle — G7 button heights audited: already at parity (no change)

**The audit's "mixed 43–61px" was a mismeasurement** — it compared the design's two button sizes against each other. Measured every `.ov-btn` on 11 staging pages plus the prototype:

| variant | staging | prototype | delta |
|---|---|---|---|
| `--sm` | **43.8px** (28 instances) | **44.5px** | 0.7px |
| `--lg` | **61px** (19 instances) | **61.5px** | 0.5px |
| GF signup submit | **47px** | **47px** | **0** |

Padding, font-size, pill radius and letter-spacing all match exactly; only two heights exist sitewide, so there is no mix to normalise. The brief's "45px / ~62px" was rounded from 44.5 / 61.5.

**Cause of the residual:** `.ov-btn { line-height: 1.2 !important }` vs the prototype's `line-height: normal`. **Left as-is on purpose** — `1.2` is font-independent, so buttons keep their height when PP Mori swaps in or a fallback font is used. Switching to `normal` would buy 0.7px and cost layout shift on font load. If exactness is ever wanted, `min-height: 44.5px` / `61.5px` gets it without that trade.

**No CSS shipped.** G7 closed in `docs/DESIGN_QA_WP_HANDOFF.md` with the measurements and the reasoning.

**Also recorded:** production runs the **legacy site** — 36KB sheet, no `ov-ds` body class, zero `ov-*` markup, WPBakery 8.7.3 vs staging's 9.0.1 — so the Phase 1 append cannot go to prod; prod needs the DS migration, and `HOMEPAGE_DESIGN_AUDIT.md`'s production section is stale.

## 2026-10-21 — Big Pickle — Hero eyebrow verified identical (no change needed)

> **Partially superseded** — see the entry at the top of this file. The **hero** eyebrow was and is correct at 10px. But generalising that value to *section* eyebrows was wrong: those are **11px** in the prototype (`common.jsx` `<Eyebrow>`), and staging shipped 10px sitewide until the fix. This entry stands for the hero only.

Checked the "hero eyebrow is 10px on WP vs 16px in the prototype" note I'd raised. **That was a measurement error on my part** — the 16px was the wrapper `div`'s inherited `font-size`, not the text. Measured the actual `<span>` on both sides at 1440 and 390:

| | font-size | weight | letter-spacing | line-height | transform | colour |
|---|---|---|---|---|---|---|
| WordPress | 10px | 600 | 1.4px | 16px | uppercase | `rgb(242,252,255)` |
| prototype | 10px | 600 | 1.4px | 16px | uppercase | `rgb(242,252,255)` |

Identical, and visible at both widths. **Nothing shipped for this** — flagging it so a future agent doesn't "fix" a non-issue.

The only remaining delta in that element is the decorative hairline: prototype `rgba(255,255,255,.65)` vs the DS token `rgba(242,252,255,.6)` — a ~5% alpha difference, imperceptible. Left alone deliberately.

## 2026-10-21 — Big Pickle — Spacing: hero stack rhythm (G10), section padding verified at parity

**Question was "adjust gaps/margins/padding without messing up WPBakery".** Measured first, and the answer split in two.

**Section padding: already at parity — left alone.** Every band on staging is `padding-block: var(--ov-section-py)` → **80px** desktop (64 / 48 / 36 down the breakpoints), the same token and scale the prototype uses, and **no `.vc_row` carries an inline padding** — i.e. WPBakery's Design Options are not setting row padding on any of the inspected pages. Total page height was within 49px of the prototype. So there was nothing to "fix" at row level, and blanket `.vc_row` rules would have been the one change that breaks the builder. Documented as a standing rule in `.clinerules`.

**Hero stack: a real drift, fixed.** `.ov-hero-card__content` (the flex column holding eyebrow → h1 → sub → CTAs) was gapped at a flat **20px** at every width, and the eyebrow carried an extra **10px** bottom margin, so the rhythm read **30 / 20 / 20**.

| width | prototype | staging before | staging now |
|---|---|---|---|
| 1440 | 40px | 20px | **40px** |
| 1100 / 900 / 768 | 28px | 20px | **28px** |
| 600 | 20px | 20px | **20px** |
| 480 / 390 | 16px | 20px | **16px** |

Sourced from the prototype's own `src/styles/tokens.css` (`.ov-hero-content`) rather than guessed, then confirmed by measurement on both sides at seven widths. Container `gap` + one eyebrow margin reset — no margins added per child, so a builder reordering of hero children can't break the rhythm. Also picked up the ≤480 card padding step (**28/20**), which the theme was missing.

**Verified on staging:** gap scale matches the prototype at 1440/1100/900/768/600/480/390, hero padding matches at 600/480/390, and the 7-page chrome sweep still reads 104/104 at rest and 73/73 scrolled with no horizontal overflow.

**Deployed:** sheet now **293,340 bytes / 11,465 lines**, re-downloaded and byte-identical to what was tested, `HERO STACK RHYTHM` marker present in the served CSS.

## 2026-10-21 — Big Pickle — Hero typography fixed on staging (weight + italic)

**Problem:** the hero H1 rendered at **400** on a **4vw** ramp and its accent phrase was **roman**, where the prototype is **800 / 63px / italic**.

**Cause — two rules inside `oceanview-wpbakery.css`, not font loading.** PP Editorial New ships 400, 400-italic, **800** and **800-italic**; the 800 faces were never requested (`document.fonts` showed them `unloaded`).

1. `.ov-hero-title { font-weight: 400 !important; font-size: clamp(28px, 4vw, 63px) !important; }` — hard-coded to the wrong values.
2. A sitewide `h1–h6 em, .ov-accent { font-style: normal !important }` reset. Because it is author `!important`, it also beat the `style="font-style:italic"` that content authors had already put **inline** on some accents — so those lost twice.

**Fix,** appended to the Design QA block (no new file):

```css
.ov-hero-title { font-weight: 800 !important; font-size: clamp(28px, 5.5vw, 63px) !important; }
body.home .ov-hero-title { font-size: clamp(28px, 8vw, 63px) !important; }   /* Hero.jsx ramps 8vw */
h1 em, h2 em, … , .ov-accent { font-style: italic !important; }               /* mirrors the reset, flips it */
```

The italic rule deliberately mirrors the reset's selector list so it wins on ties by source order, and is scoped to headings + `.ov-accent` — `<em>` in body copy is untouched. Section H2 weight stays **400** (correct per the prototype); only their accents italicise.

**Verified against the prototype** (ran `npm run dev`, measured `.ov-hero-title` on `#home` and `#about`): prototype 800 / 63px / -1.575px / italic accent on both. After the fix, WordPress matches on home, about and products; **48px at 600px** confirms the 8vw ramp; all four home H2 accents italic, H2 weight 400 unchanged.

**Deployed:** re-downloaded the live sheet first (still byte-identical to the previous upload — nothing had drifted), then uploaded. Staging sheet now **291,733 bytes / 11,415 lines**, re-downloaded and byte-identical to what was tested, `HERO TYPOGRAPHY` marker present in the served CSS.

**Still open:** production needs the same append; the P1 font-family duplication (`'Editorial New'` 700 vs `"PP Editorial New"` 800) is untouched — harmless while every `.ov-*` class uses `--ov-ff-display`.

## 2026-10-21 — Big Pickle — Phase 1 DEPLOYED to WPE staging

**Shipped:** the Design QA block, appended to `wp-content/themes/oceanviewlife/oceanview-wpbakery.css` on **oceanviewstg**. Nothing else on the server was touched — no `header.php`, no `functions.php`, no DB.

**How:** WPE SSH is publickey-only (portal key never got added), so this went over **SFTP** (port 2222, user `oceanviewstg-matt`) with `docs/wpbakery/staging-patch/remote.sh`, an `expect` driver. Two gotchas worth remembering: the SFTP prompt is `Password:` with a capital P (a case-sensitive match silently times out), and this expect build does not support `(?i)` — match the literal `assword:` instead.

**Safety checks before the write:**
- Downloaded the live sheet first: **11,144 lines / 279,059 bytes**, mtime Oct 21 04:59 — matching the clone baseline, so dev had not changed it.
- Stripped the 211-line block (+2 newlines) from the Local copy and `cmp`'d: **byte-identical** to the live file. That proves uploading the full Local file is exactly "live + block", with nothing else able to change.
- Live original kept at `.tmp/staging-backup-oceanview-wpbakery.css` (gitignored).

**Result:** remote file now **11,357 lines / 289,090 bytes**, sha256 `c3165dee…0304`, re-downloaded and byte-identical to what was tested locally; marker count exactly 1.

**Verified live on staging** (Playwright, 1440px + 390px, 7 pages: home, about, products, contact, leadership, individuals, blog):

| | at rest | scrolled |
|---|---|---|
| header stack | **104** (ticker 32 + nav 72) | **73** |
| `#content` margin-top | **104px** | **73px** |

Also: audience pill label **21.92px** in the 44px chip, section intro H2 **630px**, footer `<li>` **25.6px**, **no horizontal overflow** at either width. Notably `--ov-header-h` stays `104px` on `<html>` while the margin computes to `73px` — that is the `body:has(.ov-ticker--hidden)` rule doing the work, confirming the offset needs no theme PHP.

**No cache purge needed:** both the old and new `?ver=` URLs return the new 289,090-byte file, and inner pages already rendered `?ver=1792613005`, so the page cache revalidated on its own.

**Not deployed (deliberately):** the optional `header.php` `syncContentOffset()` and the `functions.php` GF trim. So the signup row still shows three fields (G9 open, waiting on the client's First/Last Name decision). The offset works purely in CSS.

**Security:** the deploy used the account SFTP password, which was pasted into the chat — **rotate it**. ✅ Rotated 2026-10-22 (see entry at top of this journal).

## 2026-10-21 — Big Pickle — Phase 1 made CSS-only (safest ship)

**Why:** "what is safest" — the CSS block previously depended on the `header.php` `syncContentOffset()` change to keep the offset in step as the ticker collapses. That made a *one-file, zero-PHP* ship impossible: shipping the CSS alone would leave a 31px gap under the bar when scrolled.

**Fix:** the block now tracks the collapse **in pure CSS**, using state the theme already has (`.ov-ticker--hidden` is toggled by the theme's existing inline script past 10px, and `.ov-header-bar` is a hard 72px):

```css
:root                        { --ov-header-h: 104px; }
body:has(.ov-ticker--hidden) { --ov-header-h: 73px; }
body:not(:has(.ov-ticker))   { --ov-header-h: 72px; }   /* ticker switched off */
#content { transition: margin-top .25s ease; }          /* matches the 250ms fold; off under prefers-reduced-motion */
```

Declarations on `body` beat the inherited value on `#content`, so this also cannot fight the optional JS (which writes the property on `<html>`) — the two agree.

**Verified on Local with the sync JS temporarily disabled** (`syncContentOffset()` calls/listeners commented out, then restored): at rest **104px**, scrolled **73px**, ticker element removed **72px** — and the scrolled/off states still correct with `--ov-header-h: 500px` forced onto `<html>`, proving the CSS rules, not the JS, drive it. Full sweep re-run afterwards with JS restored: 13 templates at **104/104**, scrolled **73/73**, no overflow.

**So the staging ship is now ranked by risk:** (1) append the CSS block — no PHP, cannot fatal, delete-to-rollback, fixes G2/G3/G4/G5/G6/G8; (2) *optional* `header.php` sync — measurement instead of hardcoded values; (3) *optional* `functions.php` GF trim — G9, needs the client's OK. Docs reordered to match (`docs/wpbakery/staging-patch/README.md`, `docs/WP_DEV_PUNCHLIST.md` §A0, `docs/DESIGN_QA_WP_HANDOFF.md`).



**Why:** staging has a backup in progress and dev's structure must not be reorganised. The first shape (a new `oceanview-qa-overrides.css` + new enqueue + a mu-plugin trial) added parallel structure. Reshaped so Phase 1 lands as **three edits to three files that already exist on staging** — no new stylesheet, no new `wp_enqueue_style()`, no mu-plugin, no DB change.

**What changed on Local (and therefore in the patch):**

1. **`oceanview-wpbakery.css`** — the Design QA block is now **appended** to the theme's existing sheet instead of living in its own file. Verified it is the **last stylesheet the theme loads**, so the block wins on source order exactly as before. Source of truth: `docs/wpbakery/staging-patch/oceanview-wpbakery.append.css`. It now also declares the default `:root{--ov-header-h:104px}` (previously a PHP inline style).
2. **`header.php`** — unchanged from the ticker work: `syncContentOffset()` writes `--ov-header-h` on `<html>`. Comment block corrected (it still claimed the ticker had been removed).
3. **`functions.php`** — the QA enqueue + `wp_add_inline_style` token removed (both now unnecessary); the ticker helper and the GF trim stay.

**Deleted:** `docs/wpbakery/oceanview-qa-overrides.css`, `docs/wpbakery/staging-test/` (the mu-plugin kit — superseded by this approach).

**Verified on Local after the reshape** — geometry identical to before: 104px stack on 13 templates, `#content` at y=104, `--ov-header-h:104px`, pill 21.92px, section intros 630px/18px, footer li 25.6px, footer signup `[First Name 185.8][Email 185.8][Sign Up 142.5]` with Last Name off-screen. Scrolled: stack 73px **and** content margin 73px (they stay equal → no gap). `oceanview-wpbakery.css` is the last theme stylesheet, the QA sheet is no longer requested, and the only failed request is the pre-existing external `cdn.acsbapp.com` 404.

**Handoff:** `docs/wpbakery/staging-patch/README.md` — the append block, the exact `syncContentOffset()` before/after, the `functions.php` block, upload-whole-file caveats (`header.php` calls `oceanview_ticker_enabled()`, so the two PHP files go together), 9 checks, and per-file rollback.

## 2026-10-21 — Composer — AGENTS.md master plan refresh

**What:** Replaced the scattered WP backlog in `AGENTS.md` / `CLAUDE.md` with a single **Master plan — WordPress vs prototype** section: doc map, phases 0–4, Q0/Q1/S tiers, SFTP vs WPBakery split, session prompt, ticker-stays rule. Trimmed duplicate Big Pickle prose to pointers. Synced `.clinerules`, root + doc `LOCAL_OCEAN_WP_PLAN.md` pickup links and agent prompt (Phase 1 done → promote or Phase 2).

**Next:** Matt SFTP Phase 1 to WPE staging; agents pick up Phase 2 from `AGENTS.md`.

## 2026-10-21 — Big Pickle — WP Phase 1 global chrome implemented on Local

**Scope:** global chrome parity between the Local WordPress site (`~/Local Sites/ocean/app/public/`, theme **`oceanviewlife`**) and the React prototype. Global items G1–G6, G8, G9 are closed; G7 (remaining button sizes) is partial. Page-builder items (Products nav, Contact tabs, Blog grid, Home bands) are still Phase 2 and need WPBakery admin.

> **Superseded in part — see the entry above.** This entry describes the first shape, where the parity CSS lived in a separate `oceanview-qa-overrides.css` with its own enqueue. It was reshaped the same day so the rules are **appended to the theme's existing `oceanview-wpbakery.css`** and no new file or enqueue is added. The *findings* below (offset conflicts, legacy rules, G1–G9 values) still stand; only the file layout changed.

> **Update (same day, later): the market ticker is KEPT.** The work below originally shipped with the ticker removed (the React prototype had dropped it from the shell on 2026-09-09). Matt's call was to keep it — it is part of the approved WordPress design — so WordPress **deliberately diverges from the prototype** on that one point. What that changed:
>
> - `functions.php` — the forced-off `add_filter( 'oceanview_ticker_enabled', '__return_false' )` is **removed**; the filter now passes the ACF value through, so WP Admin can still switch the ticker off and a file-only promote can pin the state.
> - Local DB — `wp_options.options_enable_stock_ticker` set back to `1` (still never pushed anywhere).
> - `header.php` — `syncContentOffset()` now writes the `--ov-header-h` custom property onto `<html>` instead of an inline `margin-top` on `#content`. An inline style loses to the `!important` offset rule, and the property is what lets the **ticker's scroll-collapse** (104px stack → 73px) stay in step with the content.
> - Header stack is **104px** (32px ticker + 72px nav) and the content starts at **y = 104**; the hero card lands at top 124. The nav bar itself is still 72px.
> - Every doc was corrected: `AGENTS.md`, `.clinerules`, `JOURNAL.md`, `docs/DESIGN_QA_WP_HANDOFF.md` (G1 + the Phase 1 section), `docs/LOCAL_OCEAN_WP_PLAN.md`, `docs/wpbakery/enqueue-example.php`, `docs/wpbakery/oceanview-qa-overrides.css`.
>

**What changed in the theme** (all file-based, so it promotes over SFTP without a database push):

- **`functions.php`**
  - `oceanview_ticker_enabled()` reads the ACF option `options_enable_stock_ticker` and passes it through an `oceanview_ticker_enabled` filter. **The ticker is KEPT** (see the update below) — the filter is left as a pass-through so WP Admin can still switch it off and a file-only promote can pin the state.
  - `wp_add_inline_style( 'oceanview-ds', ':root{--ov-header-h:104px;}' )` publishes the real header height (72px with the ticker off).
  - `oceanview-qa-overrides.css` is enqueued **after** `oceanview-wpbakery.css` (source order wins at equal specificity).
  - `oceanview_gf_signup_fields()` marks Gravity Forms #21's **Last Name** field hidden at render time (`gform_pre_render` / `gform_pre_validation` / `gform_pre_submission_filter`). GF skips hidden fields in validation, so it leaves the front end and the validation rules together.
- **`header.php`** — ticker markup gated on `oceanview_ticker_enabled()`, so a disabled ticker is never rendered (not hidden with CSS). `syncContentOffset()` now writes the `--ov-header-h` custom property onto `<html>` instead of an inline margin on `#content` — an inline style would lose to the `!important` rule, and the property keeps working when the ticker collapses on scroll.
- **`oceanview-qa-overrides.css`** (new) — G2/G3 content offset, G4 pill label line-height, G5 section measure, G6 dead gap, G8 footer rhythm.

**Root causes found (worth remembering):**

- **Two legacy writers were zeroing the content offset.** `library/dist/js/script-min.js` runs on `window.load`: `$("#content").css("margin-top", $(".header_wrapper").outerHeight())` — `.header_wrapper` is a zero-height wrapper because the DS header is `position: fixed`, so it wrote **0px** and the fixed header overlapped the top of every page. `header.php`'s inline `syncContentOffset()` also only ran once `#content` existed, so it never ran on first paint. Both write **inline** styles, so an author `!important` rule settles it: `#content { margin-top: var(--ov-header-h, 72px) !important; }`.
- **`.ov-aud-chip`'s 29px line-height was not the DS's** — it came from the legacy base stylesheet's bare `a { font-size: 18px; line-height: 29px }` (`library/dist/css/style.css`).
- **The footer link step was the legacy `ul li` rule**, not the DS's: `font-size:18px; line-height:28px; padding-left:5px; margin-bottom:5px` → 45px steps with a 5px indent. Resetting the `<li>` to the body strut (16px × 1.6) plus the DS's 12px gap gives the prototype's **37.6px**.
- **The theme's `oceanview-wpbakery.css` is a full 279KB build**, not the 27KB subset in `docs/wpbakery/` — it already contains the header/ticker/footer rules **and** a correct two-field signup row (flex row + `order` to place the button between the email field and the consent). Do not overwrite the theme copy.
- **`sticky` is unsafe for the header.** The legacy base stylesheet sets `html { overflow-x: hidden }`, which makes the root a scroll container and breaks viewport-relative sticky positioning. The bar stays `position: fixed` with a reliable content offset.

**Verified on Local** (Playwright geometry, 1440px and 390px): header stack **104px** = 32px ticker + 72px nav on 13 templates (home, about, products, contact, blog, leadership, individuals, insights, white-papers, harbourview, client-resources, NSG, 404); `#content` at **y = 104**; home hero card at **top 124 / left 20 / 1400×800**; scrolled past 10px the ticker folds away → stack **73px** and the content offset follows (no stale 32px gap); pill label **21.92px** in the 44px chip; section headline + deck **630px**, deck **18px**; the 40px `vc_empty_space` after section intros gone; footer link step **37.6px**, flush left; footer signup row `[Name 185.8][Email 185.8][Sign Up 142.5]` on one line with the consent full-width below.

**Handoff-doc figures corrected** (the earlier prose was approximate; measured prototype values win): eyebrow is **10px** (not 18 — 18 is the deck), section measure **630.9px**, footer link step **37.6px** (not 33), signup fields **234px** in the home band / **171px** in the footer.

**Repo updated:** `docs/wpbakery/oceanview-qa-overrides.css` (new mirror), `docs/wpbakery/enqueue-example.php` (now carries the ticker switch, `--ov-header-h` token, QA-sheet enqueue and the GF field trim), `docs/wpbakery/README.md`, `docs/DESIGN_QA_WP_HANDOFF.md` (status column + a Phase 1 section), `docs/LOCAL_OCEAN_WP_PLAN.md` (Phase 0/1 checked off). Also added a warning banner to the top of `docs/wpbakery/oceanview-wpbakery.css`: **that repo file is a 27KB subset with no `.ov-gform-footer` / `.ov-gform-newsletter-inline` rules at all**, so copying it over the theme's 279KB build would silently delete the newsletter row's layout.

**Loose ends / decisions for Matt:**

- ⚠️ **The newsletter form no longer collects a last name**, and GF still labels the field "First Name" where the prototype says "Name". Both are one-line changes in `functions.php` — but the data-collection change needs a client decision.
- **Next:** promote the three edits (append to `oceanview-wpbakery.css`, `header.php` `syncContentOffset()`, `functions.php` GF trim) to **WPE staging** over SFTP, purge the WPE cache, then verify before production. The Local DB value (`options_enable_stock_ticker = 1`) is **not** part of the promote and was never pushed anywhere.
- **Phase 2** still needs WPBakery admin: Products option-5 nav, Contact four tabs, Blog grid, Home bands (stats / Why Oceanview link row / Current Rates).
- **G7** — remaining primary-button heights (43–61px mixed) not yet diffed against the prototype's 45px pills.

## 2026-10-21 — Composer — Local `ocean` WP execution plan

- Added **`docs/LOCAL_OCEAN_WP_PLAN.md`** (phased checklist: Local setup → global child theme → WPBakery pages → push staging). Root pickup link **`LOCAL_OCEAN_WP_PLAN.md`** for Local modal / agent sessions.
- Local path documented: `~/Local Sites/ocean/app/public/` (pull from WPE Oceanview **Stg** with Files + Database).
- Linked from `AGENTS.md`, `CLAUDE.md`, `.clinerules`.

## 2026-10-21 — Composer — WordPress Design QA plan (Figma → agents/knowledge)

- Compared Figma **Design QA** canvas (`2026-Oceanview-Design`, node `9253:2`): WordPress captures **left**, React prototype **right** (source of truth). Scope agreed with Matt: **layout, type, buttons, nav, form UI** — not copy.
- Findings captured in **`docs/DESIGN_QA_WP_HANDOFF.md`** (global G1–G9, page-level table, fix order, prototype hash routes). Summarized open backlog in **`AGENTS.md`** / **`CLAUDE.md`**; **`.clinerules`** WordPress parity section points at the doc.
- Headline WP issues: market **ticker** + **104px** header vs prototype **72px**; **two header position models** (home hero under overlay vs inner pages with 104px body offset); Products **two-line category nav** vs prototype **option 5** full-width pills + tabs; Contact **no tab bar**; Blog **long stack** vs grid.
- **Loose ends:** Newsroom/FAQ rows on board are WP-only duplicates; article pairs and professional-resource modals not yet reviewed.

## 2026-10-21 — opencode (Big Pickle) — Products page category nav goes full width

- **Request (Matt):** make the product page nav full width; categories read **Fixed Annuities · Fixed Annuities with Flexibility · Fixed Indexed Annuities**. Follow-up: keep the **pills** (not tabs).
- `src/components/ProductsPage.jsx` — in the option-5 parent-filter nav, the desktop category row is no longer a set of small content-sized pill chips (which left ~477px of dead space to the right of a 1200px container). The three categories are now **full-width pills**, each filling an equal third of the row: `FILTER_NAV.chip` gets `flex: 1 1 0` + centered text, `chipRow` loses the horizontal-scroll setup. Pill styling is unchanged (999px radius, 13px semibold, teal border + 12% teal wash when active, subtle `var(--ov-border-soft)` border when inactive). Longest label ("Fixed Annuities with Flexibility", 183px) fits without wrapping or ellipsis down to the 900px desktop breakpoint (273px per pill).
- Product tab row below is unchanged and still filters to the active category; the two rows now align as columns (395/395/395 at 1440px).
- **Mobile unchanged** (<900px): full-width dropdown picker (category) + content-sized product tabs with horizontal scroll.
- **Bug fix (found while testing):** an explicit category/product click could be overridden mid-scroll by the IntersectionObserver scroll-spy, leaving the nav showing a different category than the one clicked. Added `SPY_LOCK_MS = 900` + `spyLockRef` — the spy ignores entries for 900 ms after a click-driven scroll. Manual scrolling still updates the nav normally.
- Also removed a pre-existing React style warning on the chips (shorthand `border` in `chip` mixed with `borderColor` in `chipOn` → both are now the `border` shorthand).
- Verified in Playwright: equal-third pills at 900/960/1024/1100/1280/1440/1920px, no wrapping/ellipsis, no horizontal overflow at 390px, all three category clicks land on the right section + product set, mobile picker selects correctly, manual scroll still drives the active category/product, 0 console errors on a fresh load. `npm run build` clean.
- Pre-existing, **not** introduced here: `#products` has ~130px of horizontal document overflow between 899px and 1100px viewport (present before this change too).

## 2026-10-21 — Grok — Products page uses parent-filter tabs

- `#products` now renders `ProductsPage` with `navVariant="parent-filter"` (option 5: category filter + product tabs). `#products-filter-test` stays on the same variant.
- Two-level sticky nav is still in `ProductsPage` as `navVariant="default"`, unused by routes.
- WordPress staging (`oceanviewstg.wpengine.com/products/`) is a separate WP build and does not pick this up from a git push of this repo.

## 2026-10-12 — deepseek-flash — Homepage design audit corrected; hero font-weight root-caused

- New `docs/HOMEPAGE_DESIGN_AUDIT.md` — **design-elements-only** comparison of staging (`mattybotstew.github.io/oceanview`) vs production (`oceanviewprod.wpengine.com`). Supersedes the design findings in the earlier session handoff.
- **Resolved the open "headline font weight differs" item.** It is a weight-value parity gap, not a fallback and not a missing font file — `PP Editorial New` loads on both. Same element, `.ov-hero-title`, three different sources:
  - `src/components/Hero.jsx` (`S.h1`) — weight **800**, `clamp(28px, 8vw, 63px)`
  - `docs/wpbakery/oceanview-wpbakery.css` (spec) — weight **800**, `clamp(28px, 5.5vw, 63px)`
  - **production live WP CSS** — weight **400**, `clamp(28px, 4vw, 63px)`
  - → staging renders Ultrabold; production renders Regular (lighter/thinner). **Production is the outlier**; 800 is already the documented spec (`.clinerules` 2026-08-31). Secondary: production's global `font-style: normal !important` reset forces the *"the retirement ahead."* accent upright, where spec/staging use teal **italic**.
  - Latent trap flagged: the WP theme ships the serif under a second family name `'Editorial New'` with Ultrabold mapped to weight **700** (DS uses `"PP Editorial New"` @ 800) — a standing source of the same class of mismatch.
- **Corrected the earlier report's inventory tables.** Those claimed 4 production-only and 3 staging-only design elements. Verified against the production page and the deployed staging bundle: **both environments render the same component set** (hero eyebrow, hero subtitle, "Discover the Oceanview Difference" CTA, full Retirement Resources 3-card grid, Current Rates, Stay Informed). The **only** production-only design element is the market ticker bar.
- Reclassified two reported defects: the "duplicated ticker block" is the marquee's loop frame (one bar, not two stacked sections) — not a design defect; the "orphaned Retirement Resources heading" is not reproducible (all three cards render).
- Recommends a P0 production-side CSS fix (weight 400→800, ramp 4vw→5.5vw, restore accent italic) and a P1 decision on whether the ticker belongs in the final design. Responsive pass still not assessed.
- No source/design-system files changed in this session — audit + documentation only.

## 2026-10-07 — opencode (deepseek-flash) — Brochures module redesign + Applications tab

- Redesigned `#brochures` into four tabs: **Brochures · Product Spec Sheets · Applications · Forms & Disclosures** (was Brochures / Product Spec Sheets / App Packs / Other). Tab persists via `?tab=` (`history.replaceState`); deep links `?product=&channel=` pre-filter Applications on first load.
- New `src/data/documents.js`, transcribed from the live page `oceanviewlife.com/resources/annuity-brochures-applications-forms/`: `APPLICATION_PRODUCTS` (5 products × channels × ~49 states = **392** app links; 6 Colorado entries are gated → acknowledgement modal), `BROCHURE_DOCS` (16 Salesforce brochure/spec/slip-sheet links), `SERVICE_FORMS` (25). All PDFs target the live WP site — no local assets.
- New `src/components/ApplicationsExplorer.jsx` — search + product chips + channel chips, grouped Product → Channel state-tile grids, live readout (“Showing X of 392”), collapse toggles, Colorado modal. ~392 nodes rendered, `useMemo` filtering, no virtualization.
- `BrochuresPage.jsx` — brochure cards resolve live PDFs (5 functional; Horizon/Topsider show “coming soon” since the prototype leads the live site); Specs tab = product spec sheets + strategy slip sheets; Forms tab = disclosures + 25 service forms. Reuses the `.ov-contact-tab` tablist/keyboard pattern.
- `src/styles/tokens.css` — new `.ov-apps-*` / `.ov-state-*` / `.ov-modal-*` classes (860px / 480px breakpoints).
- **WPBakery parity:** same classes added to `docs/wpbakery/oceanview-wpbakery.css` (header version → 1.2); new `docs/wpbakery/ov-applications-filter.js` (progressive-enhancement search/product/channel filter); JS enqueued in `enqueue-example.php`; recipe 16 + `shortcodes.md` §9 + `README.md` map/row.
- Build clean. Playwright smoke at 1440/390px: 4 tabs render; Applications shows 392 tiles / 386 external links / 6 acknowledges / 8 groups; product + search filters, deep link, Colorado modal, and tab switching verified; 0 horizontal overflow at 390px; only console error is the favicon 404.
- Data was extracted via Playwright DOM (`curl` is Cloudflare-blocked). Regenerate `documents.js` if the live list changes.

## 2026-10-07 — opencode (deepseek-flash) — White signup page list

- New doc `docs/WHITE_FORM_PAGES.md`: the four pages that render an inline white/light "Stay Informed" email capture (home `#`/`#home`/`#home-v2`, `#individuals`, `#national-senior-games`, `#alzheimers-awareness`), each with its client-request source and whether the dark footer form is hidden.
- Flagged two loose ends: `#individuals` has no documented client request and still shows the dark footer form (only page with a duplicate signup); the Alzheimer's source docx is no longer in repo/Downloads.
- Linked from `PAGES.md` (Notes for Dev) and `AGENTS.md`.

## 2026-10-07 — Grok (Hero eyebrow stroke)

- PageHero category badge (product heroes) dropped the frosted fill. Outline only: transparent background, `1px solid rgba(255,255,255,.55)`. Matched in `.ov-badge--hero` and the `#design` sample. Line-style eyebrows (home slider, PageHero `eyebrow`) were already stroke-only.

## 2026-09-30 — Grok (Renewal Rates sales CTA)

- Closing navy `CTABanner` on `#renewal-rates` now takes an optional `secondary`. Sales phone is `PillGhost light hero` with `tel:+18336567455` beside Explore Harbourview FIA. Standalone ghost button under the banner removed.

## 2026-09-30 — Grok (Renewal Rates closer-look split)

- `#renewal-rates` “Take a Closer Look at Rates That Keep Pace” is a two-column `.nsg-split`: `public/assets/harbourview-fia-hero.jpg` on the left, copy and both buttons on the right. Full `ov-container` width; stacks image then text at ≤800px. Hero image unchanged.

## 2026-09-30 — Grok (Renewal Rates hero image)

- Staging has no `/renewal-rates/` page. `#renewal-rates` hero uses the `/rates/` cover photo (`mid-50s-man-sitting-on-park-bench-looking-at-smart-phone-best-paying-annuities.png`), saved as `public/assets/renewal-rates-hero.png`, `backgroundPosition` `58% 28%`. Replaces the Harbourview FIA hero reuse. Copy unchanged.

## 2026-09-30 — Grok (Professionals hero eyebrow)

- `#professionals` hero `Eyebrow` only: `justifyContent: 'center'` and `width: '100%'` so the FINANCIAL PROFESSIONALS row sits in the middle of the container. Headline copy unchanged.

## 2026-09-30 — Grok (Renewal Rates landing)

- New unlisted route `#renewal-rates` (`RenewalRatesPage.jsx`) from Renewal Rates Landing Page web copy Draft v1. Download CTAs go to `#brochures`; Explore Harbourview FIA goes to `#harbourview-fia`. Historical 98.2% / 10.8% figures are from the draft; no live rate table.

## 2026-09-30 — Grok (Financial Professionals page)

- Rebuilt `#professionals` body from `FINANCIAL PROFESSIONALS page copy draft (1).docx`. Placeholder rates stay `X.XX%` / Effective [DATE]. Links use existing hashes only (`#products` for the rates hub, `#sales-tools`, `#brochures`, `#client-resources`, `#state-approval`, `#contact`, `#agent-portal`, `#about`, product routes).

## 2026-09-30 — Grok (CurrentRate section order)

- `#current-rate-fia` places How the Treasury Component Is Determined immediately after How CurrentRate Works (`insertAfter.howItWorks`), and CurrentRate vs Harbourview after At a Glance (`insertAfter.keyTerms`).
- Riders / Waivers section removed for this product only. `RidersSection` still renders when a product passes `riders`.
- Professional resources are 10 labeled links (rates, brochures, downloads, state-approval, comparisons, contact, agent-portal). Death benefit and RMD copy are readable blocks under Accessing Your Money. Hero line and image unchanged.

## 2026-09-30 — Grok (Harbourview FIA end sections)

- `#harbourview-fia` gained three optional tail blocks: Want to Understand FIAs First? (`#fia-overview`), Have a Retirement Situation in Mind? (`#les-market-volatility`, `#retirement-risk`), and Harbourview FIA Resources (rates, brochures, downloads).
- Dedicated “What is an MVA?” callout sits with surrender charges. CapLock compare links to `#caplock`.
- Optional `sectionOrder` on ProductDetailPage puts crediting menu, then Choosing a strategy, then Understand the Cap. Other products unchanged. Hero image field kept.

## 2026-09-30 — Grok (LevelCap and CapLock hero images)

- `#levelcap` hero is the staging content photo (couple in the tide), `public/assets/levelcap-hero.png`. Staging `og:image` was the reused Russell 2000 file and was not used.
- `#caplock` hero is the staging `ov-hero-card` background (woman biking), `public/assets/caplock-hero.png`. Copy unchanged.
- Confirmed `http://localhost:5175/oceanview/assets/levelcap-hero.png` returns 200. Sky Harbourview hero renders the beach couple.


## 2026-09-30 — Grok (Harbourview FIA hero image)

- `#harbourview-fia` hero is the staging page background (senior group selfie), saved as `public/assets/harbourview-fia-hero.jpg`, `imgFocus` `38% 40%`. Staging `og:image` (`FIA-Hero1.jpg`) was not used. Copy unchanged.

## 2026-09-30 — Grok (Harbourview MYGA hero image)

- `#harbourview-myga` hero is the staging page background (`AdobeStock_460547435-scaled.jpeg`), saved as `public/assets/harbourview-myga-hero.jpg`, `imgFocus` `center`. Staging `og:image` (`Image-MYGA1.jpg`) was not used. Copy unchanged.

## 2026-09-30 — Grok (Sky Harbourview hero image)

- `#sky-harbourview-myga` hero is the staging page background (beach couple), saved as `public/assets/sky-harbourview-hero.jpg`, `imgFocus` `78% 42%`. Open Graph photo saved as `public/assets/sky-harbourview-og.jpg` and not used on the page. Copy unchanged.

## 2026-09-30 — Grok (CurrentRate hero image)

- Pulled the CurrentRate MYGA page hero from `https://oceanviewstg.wpengine.com/products/currentrate-myga/` (WPBakery background image of two women hiking). Saved as `public/assets/current-rate-hero.jpg`. `#current-rate-fia` `image` now points at `assets/current-rate-hero.jpg`. Staging `og:image` is the site-wide Russell 2000 file and was not used.

## 2026-09-30 — Grok (LevelCap FIA page)

- `#levelcap` → `LevelCapFIAPage.jsx` on the product-detail shell. Copy follows the LevelCap draft (docx wins over staging). Rate is `X.XX%` with Effective [DATE]. Surrender schedule from the draft: 5-year 9-8-7-6-5, 7-year 9-8-7-6-5-4-3. No brochure download card. Nav added beside CapLock (header, footer, products, FIA overview, client resources, product-tab examples).

## 2026-09-30 — Grok (CapLock missing sections)

- Optional `ProductDetailPage` fields: `whatIs`, `whyGuaranteedCap`, `capDistinction`, `allocationWarning`. Current rates can take a 5-Year / 7-Year toggle and an effective-date line. CapLock uses them; other products omit the fields. Key-terms allocation row stays. Strategy row white background left as-is.
- Copy is structural (no live rates). Figma note beside the CapLock mockup: https://www.figma.com/design/fe7PYQtVJ2pNZ1VR6lznWz/2026-Oceanview-Design?node-id=9019-4565
- Nodes 9018:32 and 9018:142 were not in the file. The live mockup on “new pages” is `capsLock` (9015:9645).


## 2026-09-30 — Grok (CapLock page code)

- `#caplock` keeps the product-page shell. New optional body blocks on `ProductDetailPage`: current rates, guaranteed vs not, five steps, 9% example. Surrender, riders, income, and end of term stay. Other products are unchanged until they pass those fields.


## 2026-09-30 — Grok (CapLock shell)

- CapLock Figma direction: keep ProductDetailPage shell (hero, stats, sticky nav, CTA). New body blocks are Current Rates, Guaranteed vs Not, 5 steps, and the 9% example. Surrender, riders, income, and end-of-term stay. Same layout for Harbourview FIA, LevelCap, and Renewal Rates. https://www.figma.com/design/fe7PYQtVJ2pNZ1VR6lznWz/2026-Oceanview-Design?node-id=9018-32


## 2026-09-30 — Grok (CapLock page mockup)

- Figma mockup for `/products/caplock-fixed-indexed-annuity/` from the ticket section list, beside the old `capslock` capture. Copy draft file is not in the repo, so body copy is structural. https://www.figma.com/design/fe7PYQtVJ2pNZ1VR6lznWz/2026-Oceanview-Design?node-id=9016-32


## 2026-09-30 — Grok (brochure handoff)

- Spec Sheets stays at the five files already in the library. Topsider FIA and Current Rate have brochures only; the Spec Sheets tab says so instead of inventing rows. FIA brochure buttons are solid white (`PillWhite`) on the navy band. Other tab is grouped under category subheads.
- Captured `#brochures` into the 2026 Oceanview Design file with a dev-note frame: https://www.figma.com/design/fe7PYQtVJ2pNZ1VR6lznWz/2026-Oceanview-Design?node-id=9011-32


## 2026-09-30 — Grok (brochures nits)

- `#brochures` title is “Brochures, Applications & Forms”. FIA Download PDF uses `PillGhost light` (white on navy). Brochure cards and spec/app/other rows use existing `lpl-pillars-grid` (4 columns, 2 at 860px, 1 at 480px).


## 2026-09-30 — Grok (brochure tabs stay in the DOM)

- `#brochures` keeps Spec Sheets, App Packs, and Other in the page even when Brochures is selected. Harbourview FIA sits with Current Rate under Fixed Annuities with Flexibility. CapLock and Topsider stay on the navy FIA band with white download buttons. LevelCap brochure waits until that page exists.


## 2026-09-30 — Grok (LPL GitHub Pages)

- Horizon MYGA resource titles aligned to the temp LPL page, including the California rate sheet. Coming Soon stays off. Published to GitHub Pages.


## 2026-09-29 — Grok (prototype UI: LPL, newsroom, brochures)

- **`#lpl-landing`** — Horizon MYGA no longer `comingSoon`; brochure and rate-sheet rows added.
- **`#newsroom`** — embeds exported `RatesTab` and `DownloadsTab` from Client Resources, plus a link into the Compliance Corner filter.
- **`#brochures`** — sticky tabs: Brochures, Product Spec Sheets, App Packs, Other. Specs and other docs come from `DownloadsPage` exports.
- Product-page Figma redesigns and new Renewal Rates / LevelCap pages were not in this pass.


## 2026-09-09 — Composer (Hero mobile layout)

- **`ov-hero-ctas`** wrapper class; mobile padding override (`32px 24px` / `28px 20px`).
- Hero text + buttons share equal width; full-width stacked CTAs at ≤720px.


## 2026-09-09 — Composer (Home V2 responsive fixes)

- **Stats strip** — 2-column layout from 900px (was 720px) to fix cramped tablet cells.
- **§5 pillars** — single column at 860px with other home grids.
- **Hero CTAs** — removed `width: auto` override so mobile stacks full-width at ≤480px.


## 2026-09-09 — Composer (Home typography polish — Refined + Editorial)

- **Scoped type system** — `.home-v2-page` classes in `tokens.css`: display, h2, lead, accents, card titles, product subheads, editorial pillars.
- **Phase 1 (Refined):** mint/teal `<em>` accents on hero + all section H2s; CTABanner `title`/`titleAccent` split; 18px leads; 800-weight audience + resource titles; brighter dark-band body copy.
- **Phase 2 (Editorial):** centered §3 display intro; pillar top-border grid; 800 italic product subheads; larger stats values; signup display H2.
- **Hero:** accent restored on “the retirement ahead.”; slightly larger hero body via CSS.


## 2026-09-09 — Composer (Home V2 cutover — new index)

- **`#` / `#home` / `#home-v2`** now render `HomeV2Page.jsx` (draft S1-A homepage).
- **`#home-legacy`** retains previous `HomePage.jsx` (carousel hero, prod-parity layout) for reference.
- Footer `hideSignup` applies to all V2 home routes.


## 2026-09-09 — Composer (Remove global market ticker)

- **`Page.jsx`** — removed `TickerBar` from the global shell (all routes). Sticky header is now Header-only; scroll-hide ticker listener removed. `TickerBar.jsx` kept in repo but unused.


## 2026-09-09 — Composer (Home V2 §8 signup — footer-style split on white)

- **`#home-v2` Stay Informed** — replaced centered pill form with footer-style split: copy left, Name + Email + Sign Up row + consent right; white background; responsive stack via `.nsg-split` / `.home-v2-signup-form`.


## 2026-09-09 — Composer (Home V2 StatsStrip light variant tweak)

- **`StatsStrip variant="light"`** — stat values now `var(--ov-navy-900)` (was teal); cells center-aligned for `#home-v2` trust bar.


## 2026-09-09 — Composer (Home V2 Phase 1 — S1-A on-brand polish)

- **Reconciliation locked:** Matt chose S1-A (draft structure), light draft stats below hero, inline §8 newsletter + footer `hideSignup` on `#home-v2`. See `docs/HOMEPAGE_RECONCILIATION.md`.
- **Foundation fixes (shared):** `Highlights.jsx` heading `#233D7C` → `var(--ov-navy-900)` (A2, touches live `#`); `common.jsx` `Eyebrow` 11px / 0.1em (A3); `tokens.css` `.ov-eyebrow` default teal on light + new `.ov-eyebrow--light` for dark (A4); `Hero.jsx` skips empty `<em>` when `titleAccent` is blank (A13).
- **`#home-v2` wiring:** `Page.jsx` footer `hideSignup` for `home-v2` (A8); hero + CTABanner View Rates → `client-resources?tab=rates` (A12); §5 pillars use `.lpl-pillars-grid`; product grid responsive at 860px.
- **Live `#` unchanged** except Highlights heading color (A2 bug fix via shared component).
- **Still open:** D4 formally noted; compliance placeholders (`$XX.X Billion`, AM Best footnotes) — Phase 2.


## 2026-09-09 — Composer (Home V2 — full copy draft applied)

- **`#home-v2` now carries the full copy from `Oceanview Homepage copy draft[32].docx`** (8 sections), replacing the earlier prod-parity/wireframe copy. Live `#` / `#home` (`HomePage.jsx`) untouched.
- **Sections (top→bottom):** (1) Hero — new copy via `Hero slideOverride` (eyebrow "FIXED & FIXED INDEXED ANNUITIES", headline "Clear annuity solutions for the retirement ahead.", CTAs "Explore Annuity Options" / "View Rates"); (2) Trust bar — `StatsStrip variant="light"` with new 4 stats (`A (Excellent)` / `$XX.X Billion` / `Focused on Annuities` / `Broad Distribution`); (3) audience routing (unchanged copy); (4) dark-blue products section (Fixed Annuities + Fixed Indexed Annuities cards, replaces `ProductsCard`); (5) Why Oceanview 4 pillars (replaces `AboutBlock`); (6) retirement resources (updated copy); (7) CTA band "See what's current." / View Current Rates; (8) newsletter email capture (new in-page form, client-side only).
- **`StatsStrip.jsx`** — added optional `stats` prop (defaults to existing `STATS`; `detail` now optional). Non-breaking; live home's default navy strip unchanged.
- **Placeholders kept deliberately:** `$XX.X Billion` Total Assets (no source figure in repo — needs Finance/Legal); `Rated by AM Best*` / `Total Assets*` asterisks have no footnote text yet.
- **Verified:** `npm run build` clean; Playwright 1440px — all 8 sections render, no horizontal overflow; live `#` still shows original hero + stats.
- **Out of scope:** draft §9 (footer reorg) is sitewide and left untouched.


## 2026-09-09 — Composer (Home V2 — card CTA width fix)

- **`#home-v2` card CTAs:** Audience + retirement-resources `PillMint` buttons were stretching full card width (~460px). Root cause: `PillMint` did not forward `className`, so scoped `.home-v2-card-cta` rules in `tokens.css` (`align-self: flex-start; width: auto`) never applied; flex-column cards default to `align-items: stretch`.
- **Fix:** `Buttons.jsx` — `PillMint` now passes `className` through to `Btn`. No global `.ov-btn` changes.
- **Verified:** `npm run build` clean.


## 2026-09-09 — Composer (Home V2 — prod hero image)

- **`#home-v2` hero image:** Downloaded prod slide 1 background from `https://oceanviewprod.wpengine.com/wp-content/uploads/2020/04/home-hero.jpg` → `public/assets/home-v2-hero.jpg` (1440×585 JPEG). Wired via `Hero` `slideOverride={{ image: 'assets/home-v2-hero.jpg' }}` on `HomeV2Page` only; live `#` / `#home` carousel still uses `assets/hero-couple.jpg`.
- **Verified:** `npm run build` clean.


## 2026-09-09 — Composer (Home V2 shipped — `b7ae108`)

**Committed & pushed:** unlisted `#home-v2` homepage review surface. Live `#` / `#home` (`HomePage.jsx`) frozen until stakeholder sign-off.

- **Prod-parity rework:** `HomeV2Page.jsx` reuses live homepage components (`Hero`, `StatsStrip`, `ProductsCard`, `AboutBlock`, `CTABanner`). Wireframe-only blocks (audience routing + retirement resources) use prod card styling. Live home extracted to `HomePage.jsx`.
- **Static hero:** `Hero.jsx` optional `staticSlide` prop; `#home-v2` passes `staticSlide={0}` (first slide only, no carousel chrome). Live home keeps full 4-slide carousel.
- **Light StatsStrip:** `StatsStrip variant="light"` on `#home-v2` (white bg, teal values, navy labels). Live home keeps default navy variant.
- **Spacing fix:** removed hero `marginBottom: 40` from `Hero.jsx` and `PageHero.jsx` (global spacing cleanup).
- **CSS:** scoped `.home-v2-page` rules + `.ov-stats-grid--light` mobile dividers in `tokens.css`.
- **Routing:** `#home-v2` wired in `Page.jsx` (unlisted — no nav link). Documented in AGENTS.md, CLAUDE.md, PAGES.md.
- **Prod hero image:** added in follow-up — `public/assets/home-v2-hero.jpg` from prod `home-hero.jpg` (see entry above).
- **Still differs from prod:** Highlights replaced by audience routing; retirement resources section added; StatsStrip directly under hero (prod has Highlights first). Sign-off before cutover.


## 2026-09-08 — Cline
- **`#alzheimers-awareness` white-paper landing** — turned the staging WP "Alzheimer's Awareness / The Financial Impact of Alzheimer's" white-paper page into a consumer campaign landing (`AlzheimersAwarenessPage.jsx`), modeled on Protection-for-What's-Next / National Senior Games.
  - Sections: `.pwn-hero` photo-card hero (dual CTAs → download PDF / scroll to `#steps`) → white "Why planning matters" split (family.png placeholder) → tint stats (5.8M / 14M / $305B / $777B, `.lpl-pillars-grid`) → navy five-essential-steps rows (neutral descriptors + "not advice" note) → tint download + phone (1-833-656-7455) with white resource card → consumer email capture (`#contact`) → `CTABanner` → grey disclosures + sources.
  - Fully wired in `Page.jsx` (`ROUTE_TO_NAV: ""`, `PAGE_ROUTES`, switch, `titles`/`descriptions`, footer `hideSignup` true). Unlisted by design.
  - Stub PDF `public/assets/downloads/alzheimers-awareness-white-paper.pdf` (replace with the real compliance file).
  - Reused existing responsive classes; **no `tokens.css` change**.
  - Verified: `npm run build` clean; Playwright 1440px + 390px renders with correct title/H1, `#steps` present, no horizontal overflow, no console errors.
  - **Note:** Fixed a pre-existing broken duplicate `<section>` line in `PageHero.jsx` (uncommitted WIP) that was blocking the build.
  - **REBUILT content from the source docx** — replaced the earlier white-paper framing with the real `Oceanview_Alzheimers_Dementia_Web_Copy_Only.docx` ("Planning Ahead for Alzheimer's and Dementia — A Practical Guide to Financial Readiness", updated Sept 2026). Now: hero (real H1 + tagline + educational note) → six-question clarity split → new stats (7+ million / Nearly 13M / $409B / 19B+ hours) → 10-chapter "What's inside" preview grid (`#inside`) → 3 planning-principle quotes (navy) → "How Oceanview may support the broader plan" + annuity-fit teal card + printable-guide resource card → "Help is available" (real orgs + helplines 800-272-3900 / 800-677-1116) → consumer email → CTABanner → full disclosures + sources [1–10].
  - Updated meta title/description in `Page.jsx` to the doc's SEO title + meta description.
  - Build clean; Playwright 1440px + 390px: 4 stat cards, 10 chapter cards, 3 principle cards, tel links present, no overflow, no console errors.
  - **REBUILT to standard landing skeleton** — stakeholder asked that "all sections be the sections we always use." Removed the bespoke 10-chapter card grid, help-org grid, and principles band. Page now mirrors the National Senior Games section set & rhythm: photo-card hero → navy intro (six-questions checklist) → white image-text split → tint stat cards → white "What's inside" split (`#inside`) → tint "Oceanview support" split → white email capture → navy closing statement → CTABanner → grey disclosures + sources. Verified build + Playwright at 1440px/390px (10 sections, no overflow, no console errors).
  - **Photography**: localized 4 free Unsplash images as `public/assets/ova-*.jpg` and wired into the hero + 3 image splits (hero couple-on-pathway `Cc10IJDoj78`; family `Ul4CxTdRG_A`; planning-docs `photo-1450101499163-c8848c66ca85`; later-life finances `photo-1576477987917-9d056d379228`). Source IDs in the component header. Build + Playwright confirm all 4 load at 1440/390px, no overflow, no console errors.
  - **Level A content QA pass** — closes the main QA gaps while keeping it a landing: (1) "What's inside" now lists all 10 chapters with short real descriptors; (2) Oceanview section now balances "may help with" with the doc's "An annuity is **not**…" list; (3) added a standard "Help & resources" tint section with external links (alz.org, nia.nih.gov, medicare.gov, eldercare.acl.gov, consumerfinance.gov) + helplines. Build + Playwright verified at 1440/390px (no overflow/console errors).





## 2026-08-31 — Grok
- **Subpage hero title scale** — applied the type audit recommendations (home out of scope):
  - `PageHero` preferred size `4vw` → `5.5vw` so tablet titles don’t collapse; cap stays 63px / weight 800.
  - Partner + campaign photo-card heroes (LPL, Cetera, NSG, Protection) now match `PageHero` instead of 72px / 400.
  - Contact (64px) and legal (56px) folded into the centered-text recipe: `clamp(32px, 4.5vw, 62px)` / 400.
  - Blog articles left at 42px. WPBakery `.ov-hero-title` + Design page type table updated.

## 2026-08-17 — Composer
- **Protection section backgrounds + four-step pillars** — per Figma handoff: Two resources → navy; Why It Matters → white; How Advisors Use It → surface tint; Ask/Listen/Clarify/Connect restored with white pillar-grid styling (`.lpl-pillars-grid`, icon tiles + top borders).
- **Protection campaign imagery (GPT-5.6 Sol)** — replaced reused landing-page photos with three localized, free Unsplash images: an active senior couple for the hero, a retired couple reviewing finances, and an advisor-led client conversation. Source IDs are recorded in `ProtectionForWhatsNextPage.jsx`; desktop/mobile hero crops verified.
- **Protection hero wave clearance (GPT-5.6 Sol)** — raised the page-specific hero to 650px at 721–900px and restored 68px bottom padding at ≤480px. Measured second-label clearance: 76px at 430px, 84px at 720px, and 35px at 820px; desktop and `#lpl-landing` remain unchanged.
- **Protection hero spacing tighten** — reduced vertical gaps/padding at ≤720px and ≤480px (`.pwn-hero-body`, content gap/padding, card padding-bottom, CTA gaps). Verified 390/720/1440px; `#lpl-landing` unchanged.
- **Protection hero mobile fix** — `.pwn-hero` / `.pwn-hero-ctas` classes on `#protection-for-whats-next`; `tokens.css` overrides at ≤720px (auto height, top-aligned content, stacked full-width CTAs). Verified 390/720/1440px; `#lpl-landing` unchanged at 390px.
- **`#protection-for-whats-next` parity pass** — split photo sections (`.nsg-split`), `CTABanner` closing, PDF downloads wired to `public/assets/downloads/` (stub PDFs), agent/client blog articles (`#blog-retirement-protection-agent`, `#blog-retirement-protection-client`), article CTAs linked, `assetUrl()` on all landing pages.

## 2026-07-22 — Composer
- **`#products-filter-test` mobile nav** — option 5 sticky nav no longer dual-scrolls or crushes labels on phone:
  - Category: full-width picker dropdown (full titles) instead of horizontal chips
  - Product tabs: content-sized / grow-to-fill, horizontal scroll when needed; active tab scrolls into view
  - Removed brittle `[style*=overflowX]` CSS overrides in `tokens.css`; class-based fade on scroller only
  - Desktop chips unchanged; live `#products` untouched

## 2026-07-22 — Composer
- Updated `AGENTS.md` action items: product-nav constraints (product-first, full titles, content frozen), five options listed, `#products-filter-test` documented; live `#products` stays default until Mae sign-off.

## 2026-07-22 — Composer
- **`#products-filter-test`** — full Products page with option 5 nav (parent category filter chips + product tabs). Same catalog as `#products` via `navVariant="parent-filter"`. Live `#products` still default two-level nav.

## 2026-07-22 — Composer
- **`#product-tab-examples` rebuilt** — 5 product-first sticky tab ideas only (full titles). Same catalog body under each. No instructional copy on page. Live `#products` unchanged.
  - 1 Grouped strip · 2 Product row + parent eyebrow · 3 Labeled product groups · 4 Category prefix · 5 Products + parent filter

## 2026-07-22 — Composer
- **Product nav Variant A locked** — inline accordion spine (later superseded by product-first 5-option board above).
  - `ProductAccordionNav.jsx` remains in repo unused by the examples page.

## 2026-07-22 — Composer
- **Product tab examples** — initial 5 unrelated concepts + wiring (superseded).

## 2026-07-10 — Grok
- **#nav-dropdowns** responsive: Desktop / Mobile / Both tabs; auto-picks view from live breakpoint (1025px). Mobile phone-frame drawers use `MobileNavContent` (full expanded + per-section). Desktop panels scroll / stack ≤720px. Exports: `MobileNavContent`, `NAV_ITEMS`, `AUD_ITEMS`.

## 2026-07-10 — Grok
- **Nav dropdowns showcase** — `#nav-dropdowns` / `NavDropdownsPage.jsx` (unlisted). Stacks every desktop mega-menu open using live `TabbedDropdown` / `SimpleDropdown` + `NAV_DROPDOWNS` from Header. About + Products shown once per tab (locked). For Devn / design review.

## 2026-07-10 — Grok
- **#design page** is now dual-purpose: **WPBakery how-to at top** + full design system below.
  - Navy intro banner, setup steps, package file map, “how styles get into WPBakery” table, React→WPB map.
  - Teal **WPBakery** callouts on every system section (buttons, cards, hero, CTA, etc.) with `ov-*` classes.
  - Sidebar groups: WPBakery · Design system. Meta description updated in `Page.jsx`.

## 2026-07-10 — Grok
- Added **WPBakery design-system package** under `docs/wpbakery/` for the WordPress build-out:
  - `oceanview-wpbakery.css` — tokens + buttons, cards, hero, CTA banner/panel, forms, splits, tabs
  - `README.md` — setup, React→WPBakery map, class cheat sheets
  - `recipes.html` — Raw HTML snippets for builders
  - `shortcodes.md` — row/column recipes
  - `color-swatches.md` — hex list for Design Options
  - `enqueue-example.php` — child-theme enqueue + `ov-ds` body class
- React `#design` stays the interactive reference; WPBakery CSS is what ships on WordPress.

## 2026-07-10 — Grok
- Refreshed **Design System page** (`#design` / `DesignPage.jsx`) — was stale since 2026-06-13.
- Now imports live `PillMint`/`PillNavy`/`PillWhite`/`PillGhost`/`TextLink`, `Eyebrow`, and `CTABanner`.
- Documented full token sets (secondary colors, greys, surfaces, borders, status, CTA aliases), cards section (3 types), CTAPanel, PageHero `badge`, TextLink default navy-600, corrected CTABanner CTA (PillMint not PillNavy).
- Build passes. Committed + pushed: `a37479b` on `main`.
- Unlisted by design (same as partner/NSG landings — not a missing nav bug). Documented that in `AGENTS.md` for all agents.
- Agent handoff updated: `JOURNAL.md`, `.clinerules`, `AGENTS.md` (CLAUDE.md symlink).

## 2026-07-09 — Claude Code (Fable 5) — client-ready pass
- Applied the fixes from the earlier review of the NSG landing:
  - Navy intro: removed the body sentence duplicated by the display H2 (the H2 now carries that doc sentence verbatim; comment in JSX flags it for compliance confirm).
  - About Oceanview: converted to a two-col split with placeholder image (`lighthouse.jpg`); comment flags swap when real assets arrive.
  - Closing "Keep Moving Toward What Matters": centered statement treatment (was half-empty left column).
  - Footer newsletter now hidden on this page only (`Footer hideSignup` prop, passed from `Page.jsx`) — page keeps its own copy-doc-mandated signup; verified footer signup still renders on other pages.
  - Hero JSX comment marks where the NSGA co-brand/logo goes pending usage rights.
- Verified in browser at 1440px: all sections, no console errors, meta/title correct.
- Committed all NSG work (Grok's page + this polish).
- Still open for client/stakeholders: NSGA logo rights + real photography, CTA destinations, nav/footer link, email backend, global H2/body type scale vs Figma (affects all partner landings, decide once).

## 2026-07-09 — Claude Code (Fable 5)
- Reviewed the NSG landing (`#national-senior-games`) against Web Copy V2 doc and the Figma landing-page template (2026 Oceanview Design, node 7817-24765 = Cetera advisor landing).
- Copy matches the V2 doc verbatim, including the full disclosure block. Two invented strings to confirm with compliance: the added navy H2 "Every chapter can be full of purpose, progress and possibility." (duplicates the first sentence of the paragraph right under it) and the form success message.
- Design system usage is consistent with `PartnerLandingPage` (same S.h1/h2/body styles); no console errors; routing/meta wired correctly.
- Flagged for polish before client share: empty right half in three single-column sections (navy intro, About, closing); double email capture (NSG form + footer signup one screen apart); reused stock imagery + no NSGA logo/co-brand; H2/body sizes run smaller than the Figma (pre-existing across all partner landings, not NSG-specific).
- No code changes made this session — review only. NSG work remains uncommitted.

## 2026-07-09 — Grok
- Built **National Senior Games sponsorship landing** from Web Copy V2 doc.
- New page: `NationalSeniorGamesPage.jsx` at `#national-senior-games` (prod URL target: `/national-senior-games`).
- Sections: hero, navy intro + why we sponsor, long game / retirement, about Oceanview, email capture (client-side only), closing brand, CTABanner, compliance disclosure.
- Patterned after partner landings (hero card, Eyebrow, PillMint/Ghost, CTABanner); not a full PartnerLandingPage clone.
- Polish: moved long-game body copy into navy section; added Featured-Products-style H2 (“Every chapter can be full of *purpose, progress and possibility.*”).
- Updated `AGENTS.md` with NSG page summary for other agents.
- Copied source doc into `docs/National Senior Games Sponsorship Landing Page Web Copy V2.docx` for cross-agent use.
- Unlisted (no nav/footer link). CTAs → `#individuals` / `#about`. Stock images only.
- Loose ends: email backend; CTA confirm; nav link if desired; NSG assets.

## 2026-07-07 — Claude Code (setup)
- Adopted agent-agnostic setup: AGENTS.md is canonical (CLAUDE.md is a symlink), this journal tracks cross-agent session history.
- Recent git history at time of setup:
  - f37e666 fix: clean up Client Resources tab nav and Downloads section
  - 87133b8 refactor: convert Client Resources to ContactPage tab pattern
  - 6791788 fix: restore ?tab= navigation on Client Resources page
  - 355a5cf chore: regenerate snapshots after PageHero layer collapse
  - 4971112 refactor: collapse PageHero background layers for cleaner Figma import
  - bc7df1b chore: switch html-snapshots to external-assets approach + add .mcp.json
  - 36d9aac fix: unify product detail hero with PageHero component
  - 8088f61 chore: update .clinerules after batch 6
