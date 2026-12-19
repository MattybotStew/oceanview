# Local WordPress QA Sweep — `https://oceanview.local/`

**Date:** 2026-12-19  
**Scope:** All **92 published WordPress pages** (`post_type=page`, `post_status=publish`) at **`1440×900`** and **`390×844`** via Playwright (Chromium).  
**Theme baseline:** `oceanviewlife` (`45c81d7` pre-fix → `c39335d` post-fix in private `MattybotStew/oceanview-wp-theme`).

> **Update (2026-12-19, verified on `https://oceanview.local/` — NOT yet uploaded to staging):**
> - **Theme (`oceanview-wp-theme` @ `c39335d`):** Fixed P1 #1 (Ninja Popups `#` JS crash via `footer.php` guard → `0` JS errors), P1 #2 (`/pickleball/` `+130px` desktop overflow via `overflow-x: clip` → `0` overflow across all 92 pages), P2 #5 (all `<44px` mobile tap targets across all 92 pages: `92 → 0`!), and P2 #8 (dark-card badge contrast `0.55 → 0.78`).
> - **Custom plugin (`wp-content/plugins/tcm-vc` on Local):** Fixed P2 #6 (`/blog/` missing `<h1>` via `class/vc_featured_post.php:91` `<h1 class="ov-h2">` → `h1=1`) and P2 #7 (PHP 8.2 `Undefined variable $extra_class` in `class/vc_products_accordion_details.php:146-157`).
> - **Verified:** `92/92` HTTP 200, `0` broken images, `0` JS errors, `0` overflow (`1440px` & `390px`), `0` `<44px` mobile tap targets across all 92 pages, and `tests/shared-rates-regression.php` PASSED. See [`docs/PROD_CUTOVER_CHECKLIST.md`](../PROD_CUTOVER_CHECKLIST.md) for the exact 4-file upload list when ready for staging.

---

## Summary

| Width | Pages | Non-200 / Nav Errors | Broken Images | Real 4xx/5xx Reqs* | Uncaught JS Errors | Horizontal Overflow | Hardcoded Staging URLs | `<44px` Tap-Target Pages |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1440px | 92 | 0 | 0 | 0 | 4 | 1 | 25 | — |
| 390px | 92 | 0 | 0 | 0 | 3 | 0 | 25 | 92 |

\* Excludes `404 https://cdn.acsbapp.com/config/oceanview.local/config.json` (AccessiBe widget fails to find a config for the local `oceanview.local` hostname; not a staging/prod issue).

---

## Prioritized Findings (Pre-Prod Cutover)

### P1 — Fix Before Production Launch

1. **Uncaught jQuery selector error (`Syntax error, unrecognized expression: #`) on 4 pages:**
   - `/agent-portal/` (1440px)
   - `/product-brochures/` (1440px & 390px)
   - `/professionals/` (1440px & 390px)
   - `/sales-tools/` (1440px & 390px)
   - Likely caused by a theme/plugin smooth-scroll or tab script passing a bare `#` href into `jQuery(...)`.

2. **Desktop horizontal overflow (`+130px`) on `/pickleball/` (`id=7339`) at `1440px`:**
   - Zero overflow on all other 91 pages at `1440px` and `0/92` at `390px`.

3. **Hardcoded `oceanviewstg.wpengine.com` URLs on 25 published pages:**
   - Appears in links and uploaded PDFs across core pages including `/` (5), `/annuity-brochures-applications-forms/` (9), `/insights/` (8), `/fia-myga-sales-tools/` (6), `/products/harbourview-fixed-annuity-series/` (6), `/fia-sales-tools/` (5), `/global-footer/` (5), `/professionals-global-footer/` (5), `/professionals/` (5), `/products/` (2), `/individuals/` (2), `/client-resources/` (2), `/products/currentrate-myga/` (2), `/products/harbourview-fixed-indexed-annuity/` (3), `/protection-for-whats-next/` (2), `/sales-tools/` (2), `/retirement-risk-professionals/` (4), `/harbourview-annuity-series/` (5), `/lpl-professional-contact-page/` (5), `/thank-you-2/` (5), `/agent-portal/` (1), `/fixed-indexed-annuity-calculator/` (1), `/myga-sales-tools/` (1), `/professionals/fia-annuity-rates/` (1), `/white-papers/alzheimers-awareness/` (1).
   - **Action on prod cutover:** Run WP-CLI `search-replace 'https://oceanviewstg.wpengine.com' 'https://oceanviewlife.com'` (and verify `wp-content/uploads/2026/12/*.pdf` assets exist on prod).

4. **Known copy typos in live WP DB posts (already fixed in React prototype):**
   - `#7502` `/insights/`: `"4 Artices"` → `"4 Articles"`
   - `#61` `/products/`: `"Anual"` → `"Annual"`
   - `#7580` `/fia-overview/`: `"credits are calculated..."` → `"Credits are calculated..."` (plus stakeholder check on `"three products"` above `"TWO FIA PRODUCTS"`).

---

### P2 — Accessibility, SEO & Theme Polish

5. **Mobile `<44px` tap targets at `390px` (all 92 pages):**
   - Footer social icons `.ov-footer-social-btn` are `30×30px` (React prototype uses `44×44px`).
   - Footer newsletter checkbox `<input>` is `13×20px`.
   - Primary CTA pills `.ov-btn.ov-btn--mint` / `.ov-btn--navy` measure `43px` tall (1px shy of 44px).
   - `.ov-text-link` (`29px`), `.ov-back-link` (`29px`), Gravity Forms `.gform_button` (`70×36px`), and MSCI pagination dots (`11×11px`).
   - All of these can be fixed cleanly in one scoped `@media (max-width: 767px)` block in `oceanview-wpbakery.css` (mirroring the React `tokens.css` pass).

6. **Heading structure (`h1 !== 1` on 11 published pages):**
   - **Missing `<h1>` (`h1=0`):** `/blog/` (`id=1933`, `ov-ds=true`), `/national-senior-games/` (`id=7437`), `/pickleball/` (`id=7339`), `/retirement-risk-professionals/` (`id=5252`), `/conversion/` (`id=6051`), `/join-our-email-list/` (`id=5964`), `/topsider-fia-contact-page/` (`id=5207`), `/topsider-fia-illustration-page/` (`id=5177`).
   - **Multiple `<h1>`:** `/fixed-indexed-annuity-calculator/` (`id=3862`, `h1=44`), `/leave-a-legacy/` (`id=4823`, `h1=2`), `/thought-leadership-lp/` (`id=4819`, `h1=2`).

7. **PHP 8.2 warnings in Local PHP log (`logs/php/error.log`):**
   - `Undefined variable $extra_class` in `wp-content/plugins/tcm-vc/class/vc_products_accordion_details.php:157`.
   - `Undefined array key "plugins"` in `wp-content/plugins/js_composer/include/autoload/vc-pages/welcome-screen.php:127-128` (triggered during plugin update screen).

8. **Theme CSS contrast polish:**
   - `.ov-prd-card--dark .ov-prd-rate-lbl` in `oceanview-wpbakery.css:4379` uses `rgba(242, 252, 255, .55)` (~4.2:1 on dark navy) — bumping to `.78` brings it comfortably above WCAG AA (4.5:1) for 11px text.
