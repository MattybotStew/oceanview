# Staging → Production Cutover Checklist — OceanviewLife.com

**Target:** Promote WPE Staging (`oceanviewstg.wpengine.com`) → Production (`oceanviewlife.com`).  
**Why this is a migration, not a CSS append:** Production still runs the legacy site (`oceanview-wpbakery.css` 36 KB / 1,279 lines, WPBakery 8.7.3, `page-template-default`, no `ov-ds`). Staging runs the v2 design system (`oceanview-wpbakery.css` ~374 KB / 14,037 lines, WPBakery 9.0.1, `template-oceanview-v2`, shared ACF rates).

---

## Phase A — Before Cutover (On Staging + Local Theme)

### 1. Promote Local Theme & `tcm-vc` Fixes (`c39335d`) to Staging via SFTP (when ready)
Only **4 files** changed on Local since the Dec 14 staging sync (nothing uploaded until you say go):
- **Theme (`MattybotStew/oceanview-wp-theme` @ `45c81d7..c39335d`):**
  - `wp-content/themes/oceanviewlife/footer.php` — update-safe `window.snp_resp` guard (eliminates Ninja Popups 4.7.5 `Syntax error, unrecognized expression: #` on `/professionals/`, `/sales-tools/`, `/product-brochures/`, `/agent-portal/`).
  - `wp-content/themes/oceanviewlife/oceanview-wpbakery.css` — `html, body { overflow-x: clip; }` (fixes `/pickleball/` `+130px` desktop overflow), `.ov-prd-card--dark .ov-prd-rate-lbl` contrast (`0.55 → 0.78`), and `@media (max-width: 767px)` `≥44px` tap targets across all 92 published pages (`92 → 0`).
- **Custom Oceanview plugin (`tcm-vc`, on Local):**
  - `wp-content/plugins/tcm-vc/class/vc_featured_post.php` — `<h1 class="ov-h2">` so `/blog/` (`id=1933`) has a proper `<h1>`.
  - `wp-content/plugins/tcm-vc/class/vc_products_accordion_details.php` — add `'extra_class' => ''` default + `esc_attr()` (eliminates PHP 8.2 `Undefined variable $extra_class` warning).

> Never push the Local DB to staging. Upload only the 4 files above via `docs/wpbakery/staging-patch/remote.sh` and `cmp` after download.

### 2. Fix 3 Live Copy Typos Directly in Staging WP Admin
- [ ] **Post `#7502` (`/insights/`):** `"4 Artices"` → `"4 Articles"`
- [ ] **Post `#61` (`/products/`):** `"Anual"` → `"Annual"`
- [ ] **Post `#7580` (`/fia-overview/`):** `"credits are calculated..."` → `"Credits are calculated..."` (and confirm with stakeholders whether hero `"three products"` should read `"two products"` to match `"TWO FIA PRODUCTS"`).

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
- [ ] Confirm client sign-off on `/privacy-notice/` (Sep 2026 notice) and `/disclaimers/` cleanup.

---

## Phase B — Production Cutover (WP Engine Portal)

- [ ] **1. Create a manual WP Engine Production backup checkpoint** (Files + DB) labeled `pre-v2-cutover-YYYY-MM-DD`.
- [ ] **2. Create a manual WP Engine Staging backup checkpoint** (Files + DB).
- [ ] **3. Confirm `wp-content/uploads/2026/12/*.pdf`** (e.g., `Harbourview_MYGA_DISC-CA-Rev.-10.22.pdf`, `Harbourview_MYGA_DISC-Rev.-10.22-3.pdf`) are included in the file copy.
- [ ] **4. Copy Staging → Production** (Files + Database) in WPE User Portal, OR deploy theme + selected tables per WPE process.
- [ ] **5. Run URL search-replace on Production DB** (25 published pages currently contain hardcoded `https://oceanviewstg.wpengine.com` links/PDFs — see `docs/parity/WP-LOCAL-QA.md`):
  ```bash
  wp search-replace 'https://oceanviewstg.wpengine.com' 'https://oceanviewlife.com' --dry-run
  # verify counts, then run without --dry-run
  wp search-replace 'https://oceanviewstg.wpengine.com' 'https://oceanviewlife.com'
  ```
- [ ] **6. Flush caches & re-save Permalinks** (WP Admin → Settings → Permalinks → Save; WPE → Purge All Caches).
- [ ] **7. Verify Search Engine Visibility** (WP Admin → Settings → Reading → ensure **"Discourage search engines"** is **UNCHECKED** on Production!).

---

## Phase C — Post-Cutover Smoke Verification (10 minutes)

- [ ] **HTTP & Redirects:** Home `/`, `/products/`, `/rates/`, `/client-resources/`, `/professionals/`, `/individuals/`, `/insights/`, `/contact/`, `/lpl-landing-page/`, `/cetera-landing-page/`, `/pickleball/` all return `200` over HTTPS on `https://oceanviewlife.com/`.
- [ ] **Zero staging URL leaks:** Spot-check page source on `/`, `/products/`, `/insights/`, `/professionals/`, and `/annuity-brochures-applications-forms/` — `0` references to `oceanviewstg.wpengine.com`.
- [ ] **Rates tables:** Verify `/rates/`, `/products/harbourview-fixed-annuity-series/`, `/products/currentrate-myga/`, `/products/harbourview-fixed-indexed-annuity/` render approved General + California rates accurately.
- [ ] **Header & Ticker:** Confirm 104px header stack at rest (32px ticker + 72px nav), smooth collapse to 73px on scroll, mobile hamburger drawer works, and `hide_main_nav` pages hide nav cleanly without JS errors.
- [ ] **Forms & Popups:** Submit test inquiry on `/contact/` (Gravity Forms) and verify `/professionals/` + `/sales-tools/` load with **0 console/JS errors** on window resize.
- [ ] **AccessiBe & Analytics:** Confirm `cdn.acsbapp.com` loads cleanly on `oceanviewlife.com` (no 404) and GA4/GTM tags fire.
- [ ] **Visual check at 1440px & 390px:** Zero horizontal overflow (including `/pickleball/`), dark-card rate badges readable on `/products/`, mobile footer social buttons & newsletter checkbox comfortably tappable.

---

## Rollback Plan

If any critical regression appears on Production:
1. Open **WP Engine Portal → Production → Backups**.
2. Restore the `pre-v2-cutover-YYYY-MM-DD` checkpoint (Files + DB).
3. Purge All Caches and verify legacy `oceanviewlife.com` is restored.
