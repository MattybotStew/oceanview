# Repo vs local WP — content & image audit

Generated 2026-12-09 from the live repo (`localhost:5174`) against `oceanview.local`.
Covers all 57 routes that have a local counterpart in `src/data/localPages/linkMap.json`.

## Files

| File | What it is |
|---|---|
| `content-1440.json` | Raw per-route data: text blocks, images, hashes, boxes |
| `CONTENT-1440.md` | Full table + detail for the 15 worst routes |
| `CONTENT-CLASSIFIED-1440.md` | Missing copy classified as minor / moderate / distinct |

## How it measures

- **Text:** visible `p`, headings, list items, table cells inside the page content (header, footer, nav, forms and the mobile drawer excluded). Repo and local sequences are aligned with an LCS, so unaligned blocks are either local copy missing from the repo or repo copy not on local.
- **Images:** every `<img>` plus non-gradient `background-image`, with rendered box, natural size and an 8×8 average-hash. Images are matched by filename **or** perceptual hash (±12 bits) with an aspect guard, so a renamed copy still counts as a match.
- `Δ` = local document height − repo. Positive means the repo page is shorter.

## Headline results

- **Images:** 8 pages fixed in this pass (hero photography). Remaining real image gaps cluster in `blog`, `professional-blog`, `insights`, `sales-tools`, `national-senior-games`, `cetera-landing`, `lpl-landing`, `protection-for-whats-next`, `retirement-risk` and the LES/RRS series.
- **Content, blocked on data/compliance:** `professionals`, `rates`, `individuals`, `sky-harbourview-myga`, `harbourview-myga`, `harbourview-fia`, `caplock`, `current-rate-fia` still render placeholders (`Effective [DATE]`, `[Select Guarantee Period]`) where local shows live rates and effective dates. This is the single largest source of "missing text".
- **Content, editorial/legal — needs a decision:** `privacy` (local is a September 1, 2026 notice; repo is January 1, 2025), `sales-tools` (repo has its own MYGA/FIA tools page, local `/fia-sales-tools/` is a different page with 17 images), `blog` / `professional-blog` (different article sets and thumbnails), `client-resources` (repo product cards vs local brochure grid), `disclaimers` (local has an image block the repo does not).

## Fixed in this pass

- `agent-faqs`, `agent-portal`, `client-resources`, `faq`, `individuals`, `topsider` — hero photography imported from local and wired in.
- `our-story` — 1987 lighthouse and Bayview photos imported from local; Bayview cropped to local's 4:3.
- `compliance-corner` — local hero image imported. Still differs in **height** (repo hero 800px, local 440px), so its hash match is reported as unmatched; that is a hero-layout difference, not a wrong image.
- `individuals` still reports one extra repo image (`Noise.png`), which is the intentional grain texture, not content.
