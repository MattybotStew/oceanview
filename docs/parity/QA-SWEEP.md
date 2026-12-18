# QA sweep — repo

Every route × 1440 / 1280 / 1024 / 390. Checks: horizontal overflow, console/page errors, broken images, missing `alt`, tap targets <44px (≤767), invalid in-page links, clipped text.

## Summary

| Width | Routes | Overflow | Console errors | Broken images | Bad links | Routes with <44px targets | Clipped elements | Missing alt |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1440 | 86 | 0 | 0 | 0 | 0 | 0 | 2 | 0 |
| 1280 | 86 | 0 | 0 | 0 | 0 | 0 | 2 | 0 |
| 1024 | 86 | 0 | 0 | 0 | 0 | 0 | 2 | 0 |
| 390 | 86 | 0 | 0 | 0 | 0 | 0 | 8 | 0 |

### Tap targets under 44px — 390px
- **0 routes remaining** (verified 2026-12-18 via Playwright across all 86 routes at 390px after mobile `≤767px` touch-target pass in `tokens.css`, `ClientResourcesPage.jsx`, `MsciWorldPage.jsx`, `RatesPage.jsx`, `ContactPage.jsx`, `AlzheimersAwarenessPage.jsx`, `ProductTabExamplesPage.jsx`, and `DesignPage.jsx`).

## Most clipped text (informational — some is intentional line-clamp)
- `products` @390: 3
- `blog` @1440: 1
- `professional-blog` @1440: 1
- `blog` @1280: 1
- `professional-blog` @1280: 1
- `blog` @1024: 1
- `professional-blog` @1024: 1
- `client-resources` @390: 1
- `blog` @390: 1
- `professional-blog` @390: 1
- `newsroom` @390: 1
- `contact` @390: 1

## Images without alt
