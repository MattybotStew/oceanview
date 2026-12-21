# Staging → Production Cutover Checklist — OceanviewLife.com

**Target:** Promote WPE Staging (`oceanviewstg.wpengine.com`) → Production (`oceanviewlife.com`).  
**Why this is a migration, not a CSS append:** Production still runs the legacy site (`oceanview-wpbakery.css` 36 KB / 1,279 lines, WPBakery 8.7.3, `page-template-default`, no `ov-ds`). Staging runs the v2 design system (`oceanview-wpbakery.css` ~374 KB / 14,037 lines, WPBakery 9.0.1, `template-oceanview-v2`, shared ACF rates).

---

## Phase A — Before Cutover (On Staging + Local Theme)

### 1. Promote Local Theme & `tcm-vc` Fixes (`7def0dd`) to Staging via SFTP (when ready)
Only **6 files** changed on Local since the Dec 14 staging sync (nothing uploaded until you say go — see [`docs/LOCAL_CHANGES_QUEUE.md`](LOCAL_CHANGES_QUEUE.md) for the full `#01–#11` table):
- **Theme (`MattybotStew/oceanview-wp-theme` @ `45c81d7..7def0dd`):**
  - `wp-content/themes/oceanviewlife/header.php` — single-step `PROFESSIONALS` popup flow (`snp_snppopup-welcome2221=1` cookie + `"For licensed financial professionals only."` note), plus removed duplicate Font Awesome 5.15.4 and unused render-blocking GSAP/ScrollTrigger `<script>` tags.
  - `wp-content/themes/oceanviewlife/footer.php` — update-safe `window.snp_resp` guard (eliminates Ninja Popups 4.7.5 `Syntax error, unrecognized expression: #` on `/professionals/`, `/sales-tools/`, `/product-brochures/`, `/agent-portal/`).
  - `wp-content/themes/oceanviewlife/oceanview-wpbakery.css` — `html, body { overflow-x: clip; }` (`/pickleball/` overflow), dark-card rate label contrast (`0.55 → 0.78`), `@media (max-width: 767px)` `≥44px` tap targets (`92 → 0`), complete 14-file `PP Editorial New`/`PP Mori` `@font-face` + `"Editorial New"` alias, **sitewide `800` Ultrabold hero `<h1>` + `800 italic` hero `<em>` accents** (keeping section `<h2>`/`<h3>` & `td.ov-cr-rate` at `400`), `#70BABF` dark-hero/navy/CTA eyebrows, `PROFESSIONALS` popup polish, and mobile `/products/` sticky sub-nav pills & `.is-past` auto-hide.
- **Custom Oceanview plugin (`tcm-vc`, on Local):**
  - `wp-content/plugins/tcm-vc/class/vc_featured_post.php` — `<h1 class="ov-h2">` so `/blog/` (`id=1933`) has a proper `<h1>`.
  - `wp-content/plugins/tcm-vc/class/vc_products_accordion_details.php` — add `'extra_class' => ''` default + `esc_attr()` (eliminates PHP 8.2 `Undefined variable $extra_class` warning).
  - `wp-content/plugins/tcm-vc/class/vc_prd_scrollspy_nav.php` — toggle `.is-past` when scrolled past the last product section so the mobile sticky bar never covers the footer.

> Never push the Local DB to staging. Upload only the 6 files above via `docs/wpbakery/staging-patch/remote.sh` and `cmp` after download.

### 2. Fix 4 Live Copy Typos Directly in Staging WP Admin (already fixed on Local WP)
- [ ] **Post `#7502` (`/insights/`):** `"Retirement Risk Series 4 Artices"` → `"Retirement Risk Series 4 Articles"`
- [ ] **Post `#61` (`/products/`):** `"S&amp;P 500 Anual Point-to-Point w/ Cap"` → `"S&amp;P 500 Annual Point-to-Point w/ Cap"`
- [ ] **Post `#7580` (`/products/fia-overview/`):** `"credits are calculated in part..."` → `"Credits are calculated in part..."` (and confirm with stakeholders whether hero `"three products"` should read `"two products"` to match `"TWO FIA PRODUCTS"`).
- [ ] **Post `#6158` (`/rates/`):** `"rates for 2,3,4, 5,6, 7, and 10-year"` → `"rates for 2, 3, 4, 5, 6, 7, and 10-year"`

### 3. Compliance & ACF Shared-Rates Sign-Off (Critical!)
Since Dec 14 removed the `ov_rates_public_enabled()` environment gate in `inc/shared-rates.php`, **whatever is saved in ACF renders live immediately on production**. Before pushing staging → prod, verify in WP Admin → Shared Rates:
- [ ] **5 configured products (`general` + `ca`, 10 schedules):**
  - `harbourview-myga` (eff `2026-11-20`, rev `2026-11-20`)
  - `currentrate-myga` (eff `2026-12-07`, rev `2026-12-07`)
  - `sky-harbourview-myga` (eff `2026-11-20`, rev `2026-11-20`)
  - `harbourview-fia` (eff `2026-11-20` — **`reviewed_date` currently blank**)
  - `caplock-fia` (eff `2026-11-20` — **`reviewed_date` currently blank**)
- [ ] Confirm with Mae/compliance whether `reviewed_date` (FIA schedules) and `valid_through` (blank across all 10) should be populated before go-live.
- [ ] Confirm **withheld products** (`levelcap-fia`, `horizon-myga`, `topsider-fia`) remain unconfigured unless channel-approved rates have been signed off (they currently fail closed cleanly with `rate_acf_missing`).
- [ ] Confirm client sign-off on `/privacy-notice/` (Sep 2026 notice) and `/disclaimers/` cleanup (currently still cites stale **`A.M. Best Rating as of December 11, 2024`** instead of `February 11, 2026`, and prints `www.oceanviewstg.wpengine.com` twice in visible text).

---

## Phase B — Production Cutover (WP Engine Portal)

- [ ] **1. Create a manual WP Engine Production backup checkpoint** (Files + DB) labeled `pre-v2-cutover-YYYY-MM-DD`.
- [ ] **2. Create a manual WP Engine Staging backup checkpoint** (Files + DB).
- [ ] **3. Confirm `wp-content/uploads/2026/12/*.pdf`** (e.g., `Harbourview_MYGA_DISC-CA-Rev.-10.22.pdf`, `Harbourview_MYGA_DISC-Rev.-10.22-3.pdf`) are included in the file copy.
- [ ] **4. Copy Staging → Production** (Files + Database) in WPE User Portal, OR deploy theme + selected tables per WPE process.
- [ ] **5. Run URL search-replace on Production DB** (25+ published pages currently contain hardcoded `https://oceanviewstg.wpengine.com` links/PDFs, and `/disclaimers/` prints plain `www.oceanviewstg.wpengine.com` twice in body text — see `docs/parity/WP-LOCAL-QA.md`):
  ```bash
  wp search-replace 'https://oceanviewstg.wpengine.com' 'https://oceanviewlife.com' --dry-run
  wp search-replace 'www.oceanviewstg.wpengine.com' 'www.oceanviewlife.com' --dry-run
  # verify counts, then run without --dry-run
  wp search-replace 'https://oceanviewstg.wpengine.com' 'https://oceanviewlife.com'
  wp search-replace 'www.oceanviewstg.wpengine.com' 'www.oceanviewlife.com'
  ```
- [ ] **6. Flush caches & re-save Permalinks** (WP Admin → Settings → Permalinks → Save; WPE → Purge All Caches).
- [ ] **7. Verify Search Engine Visibility** (WP Admin → Settings → Reading → ensure **"Discourage search engines"** is **UNCHECKED** on Production!).
- [ ] **8. Deactivate QA-only plugins on Production** — deactivate **BugHerd (`bugherd/bugherd.php`)** so the QA sidebar widget does not load for public visitors.

---

## Phase C — Post-Cutover Smoke Verification (10 minutes)

- [ ] **HTTP & Redirects:** Home `/`, `/products/`, `/rates/`, `/client-resources/`, `/professionals/`, `/individuals/`, `/insights/`, `/contact/`, `/lpl-landing-page/`, `/cetera-landing-page/`, `/pickleball/` all return `200` over HTTPS on `https://oceanviewlife.com/`.
- [ ] **Zero staging URL leaks:** Spot-check page source on `/`, `/products/`, `/insights/`, `/professionals/`, and `/annuity-brochures-applications-forms/` — `0` references to `oceanviewstg.wpengine.com`.
- [ ] **Rates tables:** Verify `/rates/`, `/products/harbourview-fixed-annuity-series/`, `/products/currentrate-myga/`, `/products/harbourview-fixed-indexed-annuity/` render approved General + California rates accurately.
- [ ] **Header & Popups:** Confirm `72px` fixed header at rest and on scroll, mobile hamburger drawer works, `PROFESSIONALS` popup skips Ninja Popup `#2221` when clicked through (while direct `/professionals/` landings still trigger `#2221`), and `hide_main_nav` pages hide nav cleanly without JS errors.
- [ ] **Forms & Popups:** Submit test inquiry on `/contact/` (Gravity Forms) and verify `/professionals/` + `/sales-tools/` load with **0 console/JS errors** on window resize.
- [ ] **AccessiBe & Analytics:** Confirm `cdn.acsbapp.com` loads cleanly on `oceanviewlife.com` (no 404) and GA4/GTM tags fire.
- [ ] **Visual check at 1440px & 390px:** Zero horizontal overflow (including `/pickleball/`), dark-card rate badges readable on `/products/`, mobile footer social buttons & newsletter checkbox comfortably tappable.

---

## Rollback Plan

If any critical regression appears on Production:
1. Open **WP Engine Portal → Production → Backups**.
2. Restore the `pre-v2-cutover-YYYY-MM-DD` checkpoint (Files + DB).
3. Purge All Caches and verify legacy `oceanviewlife.com` is restored.
