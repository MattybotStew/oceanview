# Project journal — oceanview

Shared session log for all AI agents. Newest entries at the top.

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
