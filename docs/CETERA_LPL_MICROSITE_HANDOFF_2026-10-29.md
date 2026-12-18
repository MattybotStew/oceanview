# Cetera + LPL microsite refinement — WP/WPBakery handoff (2026-10-29)

**Round:** Mae's 2026-10-29 staging refinement (Cetera + LPL) **plus** the missed Professional Blog redesign.
**Target:** client **staging review only**. The 2026-11-05 date is the client push target, **not** deployment authorization.
**Prototype source of truth:** `#cetera-landing`, `#lpl-landing`, `#professional-blog` in this repo (`npm run dev`).
**WordPress:** theme `oceanviewlife`, file `oceanview-wpbakery.css` (append-only — see `AGENTS.md` traps).

> **Read this first:** no numeric rate value in this build is approved. Every rate module ships in its
> *withheld* state ("published in the linked rate sheets") on purpose. See **§5 Approvals & dependencies**
> before anyone types a rate into WPBakery.

---

## 1. What changed vs the previous partner pages

| | Before | Now |
|---|---|---|
| Shell | `PartnerLandingPage.jsx` (hero card + email capture + case study) | `PartnerMicrosite.jsx` (shared by both channels) |
| Hero | Full-height marketing hero | **Compact** hero, rates reachable in the first scroll |
| Nav | Global header only | **Local utility bar** (audience + support owner + phone + section anchors) |
| Rates | One generic block | **Per-product rate groups** with region toggle, qualifier, PDF links, withheld state |
| Products | Grid of 3 cards | **Alternating navy product stories** with one-sentence positioning + "consider when" |
| Proof | Generic marketplace/hospitality logos | **Oceanview-only AM Best** strip (A Excellent, stable, Feb 11 2026) |
| Support | One generic lead form | **Named channel panels** (Cetera: NFG + Cetera; LPL: Simplicity) |
| Email capture | Present | **Removed** on both pages, and suppressed in the global footer for these two routes |
| Case study (John/Betty) | Present | **Removed** on both pages |

`PartnerLandingPage.jsx` is now unreferenced by any route. Leave it in place (historical) or delete in a
separate cleanup — it is **not** part of this round.

---

## 2. Section order (build in this order)

### Cetera — `#cetera-landing`

1. Local utility bar — "For Cetera financial professionals" / "Wholesaling support: NFG Brokerage" / `801-568-2626` / `annuitysolutions@cetera.com` / 5 anchors
2. Compact hero — H1 "Current rates and resources for *Cetera financial professionals.*" + product line + 2 CTAs + support line
3. Current rates — **3 groups**: Harbourview MYGA, Harbourview FIA, CapLock FIA
4. Products — 3 alternating navy stories
5. Sales resources + product materials — 2 featured cards + 3 document groups (brochure / specs / National + CA rate sheet)
6. Financial strength — AM Best proof panel
7. Cetera + NFG support — **2 panels**
8. Final contact band — NFG email / NFG phone / Cetera email
9. Disclosures (professional-use-only statement + compliance-pending note)
10. Global footer (**no signup form on this route**)

### LPL — `#lpl-landing`

1. Local utility bar — "For LPL financial professionals" / "Distributed by Simplicity" / `855-805-7684` (no channel-specific email was supplied, so none is shown — **do not invent one**)
2. Compact hero
3. Current rates — **2 groups**: Harbourview FIA, Horizon MYGA
4. Products — 2 alternating navy stories
5. Sales resources — 2 featured cards + 2 document groups (Salesforce brochure + National/CA rate links)
6. Financial strength — same AM Best panel
7. Simplicity support — **1 panel** (phone + Find Your Wholesaler)
8. Final contact band — Call Simplicity / Find Your Wholesaler
9. Disclosures (+ Horizon initial-period/non-renewing/rider paragraph)
10. Global footer (**no signup form**)

---

## 3. Module specifications

### 3.1 Local utility bar (`.pm-local`)
- Two rows: identity + contact, then horizontal section anchors.
- Left: audience label (10px, uppercase, `.12em`) over support-owner line.
- Right: `tel:` and `mailto:` links with icon. **Only render email if a channel-approved address exists** (LPL currently has none).
- Mobile ≤720px: anchors become a single scrollable row with a right-edge fade — do not wrap or hide anchors.
- WP: Raw HTML block at the top of the page template, **below** the fixed header.

### 3.2 Compact hero (`.pm-hero`)
- 2-column at ≥1025px (copy 1.15fr / image .85fr), image first at ≤1024px, image capped 150px at ≤720px.
- H1 is a **heading 2 size** (`clamp(28px, 3.4vw, 44px)`) — the hero is deliberately shorter than a marketing hero. Do not inflate it back to 63px.
- Exactly 2 CTAs: primary jumps to the rates anchor, secondary routes to the channel's support contact.
- Image is decorative-but-labelled; alt text describes the scene, never the product.

### 3.3 Rate module (`.pm-rate`) — the important one

**Desktop:** 3 equal columns (Cetera) / 2 (LPL). **≤1024px:** single column, stacked.

Each group renders, in order:

| Element | Rule |
|---|---|
| Product type | 10px uppercase eyebrow |
| Product name | 20px display, sentence case |
| Core label | What the number *means* — e.g. "Special fixed strategy: Contract Year 1 only." Never omit this |
| Region toggle | National / California, `aria-pressed`, per group (each group keeps its own state) |
| Chip(s) | Premium band (only when a band is actually in force) and/or strategy scope |
| Table | **Only if approved rows exist.** Columns: Term / Rate / Strategy (strategy column only when the group has strategies) |
| Withheld state | When no rows: icon + one sentence pointing to the linked sheet. **This is the shipping state today** |
| Qualifier | The compliance sentence — FIA Year 1, MYGA initial period, CapLock cap-not-return |
| Links | National + California rate sheets, adjacent to the group, never in a footer list |
| Effective date | Bottom of the module |

**Insertion rule (locked):** rate number, effective date, PDF, and qualifier update **together, from one
approved source**. If any one of the four is missing, the module stays in the withheld state. No partial
tables, no "approx.", no previously-used values.

**Row shape** (add to `data.rates.groups[n].rows` — no structural change needed):

```js
{ term: '5-year', rate: 'x.xx%', strategy: 'S&P 500 Cap', state: 'California' } // state omitted = National
```

Columns are already responsive: on mobile the table scrolls inside its card, the rest of the page does not.

### 3.4 Product stories (`.pm-product`)
- Alternating media side; navy band; 20–26px italic teal headline (one sentence).
- Body paragraph = positioning, not a feature list.
- CapLock and Horizon add a two-column **"What stays the same / What can change"** block. Keep it for those two only.
- "Consider when:" line stays as a labelled sentence, not a bullet list.
- Links are inline underlined text — brochure / specs / rates.

### 3.5 Resources (`.pm-featured`, `.pm-doc-group`)
- Two featured editorial cards first (Rates That Keep Pace, Oceanview Financial Strength), then document groups **per product**.
- Each row: micro-label (Client Brochure / Product Specifications / Current Rate Sheet) over the document title.
- Cetera: CapLock brochure is visually emphasised.
- LPL: real Salesforce document URLs are already wired; **spec links still point at the internal library**.
- Mobile: groups stack, rows keep the icon at the right edge.

### 3.6 Financial strength (`.pm-strength`)
- Oceanview-only. **AM Best A (Excellent), Stable, February 11, 2026, third highest of 15 categories.**
- Panel shows value, outlook, "rating as of", category rank.
- Mandatory footnote: ratings are opinions, subject to change, do not guarantee claims payment.
- Replace any older generic proof carousel/logos with this panel — do not keep both.

### 3.7 Support panels (`.pm-support__card`)
- **Cetera:** NFG Brokerage (product/wholesaling, `annuityquotes@nfgbrokerage.com`, `801-568-2626`) **and** Cetera Annuity Solutions (platform/sales, `annuitysolutions@cetera.com`).
- **LPL:** Simplicity only — `855-805-7684` + Find Your Wholesaler link. No email.
- Each panel carries a footnote stating what that team does and does not handle (NFG is not the insurer).
- No generic Oceanview lead form anywhere on either page.

### 3.8 Final band + disclosures
- Navy card with H2 + 2–3 actions on the right.
- Disclosures start with a bold **"For financial professional use only…"** audience statement.
- Last line is a compliance-pending note — keep it visible in staging so nobody mistakes the page for approved.

---

## 4. Hidden / removed modules

| Module | Where it was | Action | Where enforced |
|---|---|---|---|
| John/Betty case study | `PartnerLandingPage.jsx` | Not rendered by the new shell | `PartnerMicrosite.jsx` |
| Consumer email signup | Page body + global footer | Removed from body; footer signup suppressed | `Page.jsx` → `<Footer hideSignup={… "cetera-landing" … "lpl-landing" …}>` |
| Generic Oceanview lead form | Old partner shell | Not rendered | `PartnerMicrosite.jsx` |

**WP:** the footer signup is a builder row, not a theme toggle. On the staging Cetera and LPL pages, disable/remove
that row explicitly, and do **not** add the consumer newsletter shortcode. Every other page keeps it.

---

## 5. Approvals & dependencies (map, do not invent)

| # | Item | Needs | Blocks | Current prototype behaviour |
|---|---|---|---|---|
| D1 | Cetera MYGA/FIA/CapLock rate values + effective dates | Product + NFG + Cetera approval, one effective-dated sheet | §3.3 numeric tables | Withheld state; links to rates hub |
| D2 | Cetera National + California rate PDF URLs | Current approved Cetera files | Rate links, doc rows | Point at `#client-resources?tab=rates` |
| D3 | Cetera brochure + spec PDFs | Approved Cetera product assets | Product links, doc rows | Point at `#brochures?tab=brochures` / `?tab=specs` |
| D4 | NFG logo artwork | Supplied asset (not in repo) | NFG panel branding | Text-only panel — no stand-in logo |
| D5 | NFG ↔ Cetera contact ownership | Written confirmation from both | Support panel copy, final band routing | Implemented as drafted in the handoff |
| D6 | LPL REV2 source document | ✅ **Resolved 2026-10-31** — REV2 copy supplied in full; the page now follows it verbatim (treated as proposed copy, not final Compliance approval) | — | Implemented from REV2 text |
| D7 | LPL rate values/effective dates | Current Simplicity/LPL-approved sheet | §3.3 numeric tables | Withheld state |
| D8 | Horizon term availability (3/5/7/10) | Platform approval per term | Term list | No terms asserted |
| D9 | Horizon band + Base vs Optional rider rates | One effective-dated sheet | Horizon table | Withheld state |
| D10 | Simplicity wholesaler-map URL | Confirmed current map link | "Find Your Wholesaler" | Provisional `https://www.simplicitygroup.com/` |
| D11 | `#horizon-myga` destination | Confirm page name/form/maturity wording | Horizon product link | Internal anchor, unverified target copy |
| D12 | Policy-form / state / rating / index-licensor disclosures | Compliance | Final disclosure block | "requires Compliance approval" note shown |

Ask for D1, D2, D7, D9 first — they are the four that change what the page literally says.

---

## 6. WP / WPBakery build notes

- **Append-only** CSS. Do not replace `oceanview-wpbakery.css`. Port the `.pm-*` block from `src/styles/tokens.css` into the Design QA block at the end of the sheet, keeping the `#content` prefix discipline for any shared selector.
- Row mapping: local bar → Raw HTML; hero → Raw HTML (two columns); rates → Row with 3/2 equal columns each containing a Raw HTML card; products → alternating Rows with `ov-section` navy background; resources → 2-col Row + 3-col document Row; strength → 2-col Row; support → 2-col Row; final band → Raw HTML card inside a section; disclosures → Raw HTML.
- `scroll-margin-top: 96px` on all anchor targets (`.pm-anchor`) — the WP header stack is **104px at rest / 73px scrolled**, so verify anchor offsets on WP rather than copying 96px blindly.
- Ticker **stays** on WP (104px stack). The prototype has no ticker; that divergence is intentional.
- Rate tables: do not paste numbers into Raw HTML by hand. When D1/D7/D9 land, update the source of truth and the WP block in the same commit as the PDF and effective date.
- Buildings/anchors: the regional toggle is a first-of-its-kind component on WP — implement as two buttons with `aria-pressed` and a CSS-only or small JS filter; no framework required, but do not ship it as a `<select>` "for simplicity".

---

## 7. Analytics

Fire on the shared shell; page identity comes from a constant, not the URL.

| Event | Trigger | Params |
|---|---|---|
| `partner_page_view` | page mount | `channel` = `cetera` \| `lpl` |
| `partner_nav_anchor` | local bar anchor click | `channel`, `anchor` |
| `partner_rate_region` | National/California toggle | `channel`, `group`, `region` |
| `partner_rate_link` | any rate-sheet link | `channel`, `group`, `region`, `destination` |
| `partner_doc_open` | brochure/spec click | `channel`, `product`, `doc_type` |
| `partner_product_link` | story-level link | `channel`, `product`, `target` |
| `partner_support_contact` | email/tel/map click | `channel`, `panel`, `type` = `email` \| `phone` \| `map` |
| `partner_final_cta` | bottom band actions | `channel`, `action` |

Guardrails: no PII in params, no rate values in event payloads, no cross-channel attribution assumptions.
When numeric rates go live, add `rate_effective_date` to `partner_rate_link` only.

---

## 8. QA checklist

### Structure
- [ ] Cetera renders local bar → hero → rates → products → resources → strength → support → final → disclosures → footer.
- [ ] LPL renders the same order with 2 rate groups / 2 products / 1 support panel.
- [ ] No case study, no email signup, no generic lead form on either page.
- [ ] Footer signup suppressed on **both** routes only; all other pages unchanged.
- [ ] Global footer, legal links, cookie controls intact.

### Rates
- [ ] No bracketed placeholder or rounded/invented value anywhere (search `[`, `X.XX`, `TBD`).
- [ ] Every numeric table is accompanied by term, product, strategy/state, effective date and qualifier.
- [ ] National/CA links sit adjacent to their group.
- [ ] FIA copy says Contract Year 1 **only**.
- [ ] CapLock says guaranteed **cap**, not guaranteed interest.
- [ ] Horizon says initial period, **not** another multi-year renewal; base vs optional rider stated.
- [ ] Withheld state appears wherever approval is unestablished.

### Content
- [ ] AM Best facts read A (Excellent) / Stable / February 11, 2026 / third of 15 — no other proof marks.
- [ ] Professional-use-only statement present above the disclosure paragraphs.
- [ ] Cetera emails/phone and LPL phone exactly as supplied; LPL shows no invented email.
- [ ] No consumer-facing language ("start your retirement journey") on either page.

### Layout
- [ ] 1440: rate groups sit 3-up / 2-up, no orphan column, hero + rates within one scroll.
- [ ] 390: single-column stack, no horizontal overflow (`scrollWidth === clientWidth`).
- [ ] Long email addresses don't force card width at 320px.
- [ ] Region toggle reachable and operable by keyboard; `aria-pressed` flips.

### Accessibility
- [ ] One `h1` per page; headings descend without skipping.
- [ ] Every rate table has a caption; icon-only links have accessible names.
- [ ] Focus ring visible on anchors, toggles, and document rows.
- [ ] Colour contrast ≥ 4.5:1 for body text on both white and navy bands.

### Professional Blog
- [ ] `#professional-blog` renders the approved `#blog` design with an `h1`.
- [ ] Existing posts, categories, dates and excerpts unchanged.
- [ ] Listing → post → return-to-listing links all work.
- [ ] No consumer-only promotional band replaces an existing module.

---

## 9. Professional Blog (missed item)

The approved design is the **current `#blog`** page (`BlogPage.jsx`). It was not rebuilt — it was surfaced
under its own route so the professional audience can be reached without duplicating the design.

- Route alias: `#professional-blog` → `BlogPage` with `heading="Financial Professional Blog"`.
- Title: "Financial Professional Blog — Oceanview". Description written in `Page.jsx`.
- Added a visually hidden `h1` (the approved design opens on the featured post) — also fixes the missing `h1` on `#blog`.
- Content, categories, post links and images are untouched.

**WP:** the live blog index is DB/WPBakery content. To ship this:
1. Confirm with the client whether the professional blog is a **new page** (`/professional-blog`) or a section on the existing blog.
2. If new: duplicate the existing blog page (content + builder rows), keep the same post loop/query, change only the page title and the audience framing.
3. Preserve every existing post, category, date and excerpt — this is a redesign, not a content migration.
4. Verify listing → post → back-to-listing navigation after duplication; duplicated builder pages commonly keep the old page's links.
5. Do not add the consumer newsletter row to this page.

---

## 10. Known gaps carried out of this round

- No channel-approved rate values, so **all numeric tables are withheld on both pages**.
- Cetera rate/doc links are internal placeholders; LPL spec links and the Simplicity map are provisional.
- NFG logo not in repo.
- Compliance has not reviewed the final disclosure block.
- No WP deployment was performed in this round; this document is the build brief.

---

## 11. LPL REV2 copy pass (2026-10-31)

`Oceanview_LPL_Microsite_Staging_Refinement_Copy_Design_Handoff_REV2.docx` (October 28, 2026) was supplied
in full after the first build. The LPL page has been rewritten against it verbatim. **REV2 is a refinement,
not a redesign** — October 28 components, shorter hero, rates directly beneath it, corrected product
language, Simplicity routing.

**What changed in this pass**

| Area | Now reads |
|---|---|
| Utility bar | FOR LPL FINANCIAL PROFESSIONALS / DISTRIBUTED BY SIMPLICITY + `855-805-7684` + **Find Your Wholesaler** link added to the bar |
| Hero | Single REV2 body paragraph (no extra product line); CTAs View Current LPL Rates / Contact the Simplicity Sales Desk; hero height 497 → **402px**, rates top 665 → **570px** at 1440 |
| Rates intro | REV2 verbatim — FIA Year 1 vs Horizon initial multi-year period, availability by state/term/premium/options |
| FIA label | "Special fixed strategy rates: Contract Year 1 only" |
| Horizon label | "Guaranteed interest rates for the selected initial guarantee period" |
| Qualifiers | Both replaced with the REV2 wording |
| Rates closing | "Confirm current rates, state availability and LPL eligibility with Simplicity before submitting business." |
| Products heading | "Two products. Different roles in the conversation." (section intro removed — REV2 has none) |
| FIA story | REV2 headline + body; CTAs Brochure / Specifications / **Explore Current FIA Rates** |
| Horizon story | REV2 headline + **two** body paragraphs (initial period, no multi-year renewal, rider mechanics); CTAs Brochure / Specifications / **Explore Current Horizon Rates** / View Horizon MYGA Details |
| Featured resources | Advisor-facing Financial Strength wording |
| Application guidance | "For LPL-specific application forms, requirements and submission guidance, contact Simplicity." |
| Why Oceanview | Eyebrow changed to "Why Oceanview"; REV2 body + REV2 rating qualifier |
| Simplicity support | Heading "Have a case in mind? Start with Simplicity."; REV2 body; **Find Your Simplicity Wholesaler**; REV2 closing line |
| Disclosures | Both REV2 paragraphs verbatim + Compliance-approved LPL-specific disclosures still to be added |

**Still withheld by requirement:** no numeric rate tables, no terms asserted (5/7/10 FIA years and 3/5/7/10
Horizon years all need live-availability confirmation), no Horizon band rate without a named band and rider
election. The October 7 FIA analysis remains historical and non-publishable.

**Corrected / removed per REV2:** John & Betty case story, Join Our Email List, Bayview-backing implication,
generic "Built for advisors" tiles, "top-tier" / "transparent by design" / "no gimmicks" claims,
"guaranteed for full contract term" language, and the old 60/40 piece. "Learn More About MYGAs" is replaced
by "View Horizon MYGA Details".

**Open before release:** corrected Rates That Keep Pace PDF (September version has an outdated Vermont
restriction); Horizon October 13 specs vs October 28 sheet premium-band/form-language reconciliation;
corrected Horizon product-name/form/maturity wording at the `#horizon-myga` destination; North Carolina
new-business pause and platform-specific state permissions; Product/Compliance sign-off on product
explanations, guarantees, rider/liquidity language, rating text and disclosures.
