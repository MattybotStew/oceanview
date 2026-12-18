import PartnerMicrosite from './PartnerMicrosite.jsx'

/* ─────────────────────────────────────────────────────────────────────────────
   LPL microsite — 2026-10-29 staging refinement (REV2)

   Copy source: Oceanview_LPL_Microsite_Staging_Refinement_Copy_Design_Handoff_
   REV2.docx (October 28, 2026) — treated as proposed handoff copy, NOT final
   Compliance approval.

   REV2 is a refinement, not a redesign: keep the October 28 components, add the
   compact LPL/Simplicity utility bar, move rates directly below a shorter hero,
   correct the product language, route inquiries to Simplicity.

   RELEASE DEPENDENCIES (do not ship until resolved)
   • Numeric rate tables are WITHHELD by requirement. Live LPL-approved terms,
     states, rates and rider options are unconfirmed:
       – FIA: the supplied analysis lists 5, 7 and 10 years — do not assume any
         term (or a 3-year term) is approved.
       – Horizon: October 28 sheets need LPL/Simplicity confirmation; the legal
         block carries an older AM Best date and a Harbourview reference.
       – Resolve premium-band / form-language differences between the October 13
         Horizon specs and the October 28 rate sheets.
       – The October 7 FIA analysis is historical, not a publishable source.
   • Never show a Horizon band rate without naming the band and rider election.
   • "Find Your Simplicity Wholesaler" uses the Simplicity Group site as a
     provisional destination — replace with the confirmed current URL.
   • Spec links resolve to the internal document library; replace with current
     LPL-approved files. A corrected "Rates That Keep Pace" PDF is required (the
     September version carries an outdated Vermont restriction).
   • The existing Horizon page's product-name / form / maturity wording must be
     corrected before it is treated as an authoritative destination
     (#horizon-myga).
   ──────────────────────────────────────────────────────────────────────────── */

const RATES_HUB = '#client-resources?tab=rates'
const DOCS_SPECS = '#brochures?tab=specs'

const FIA_BROCHURE = 'https://oceanviewlife.my.salesforce.com/sfc/p/6g000005gt9s/a/Pd000005NleT/ISTBE3iEZCusPX0Kw2yhO0orYuaQ2vRFL4H_kKn1EYc'
const FIA_RATE_NATIONAL = 'https://oceanviewlife.my.salesforce.com/sfc/p/6g000005gt9s/a/Pd0000023ma1/yN2kYFFCSXMjHySOKS2n14P_eTfLTpw2SrQOJukFjnY'
const FIA_RATE_CA = 'https://oceanviewlife.my.salesforce.com/sfc/p/6g000005gt9s/a/Pd0000023mWn/AWEJoneUHfcYoDZ0vMESPYQrzMJj0MPz1Tfs5lgh.1s'
const HORIZON_BROCHURE = 'https://oceanviewlife.my.salesforce.com/sfc/p/6g000005gt9s/a/Pd00000246AX/O2HX0EE.HswuTmNYG36FTNl1dX29M4w278uIjhcVZUQ'
const HORIZON_RATE_NATIONAL = 'https://oceanviewlife.my.salesforce.com/sfc/p/6g000005gt9s/a/Pd0000025Rfx/ouxSlXncX2mj5MjTlikjw0975xmLM2HB_belSDkog0Q'
const HORIZON_RATE_CA = 'https://oceanviewlife.my.salesforce.com/sfc/p/6g000005gt9s/a/Pd0000025Rcj/Wk5f0fjP82xwDuZLAxIqgPeG_xDZMYiMRsMC6UV7jFA'
const SIMPLICITY_WHOLESALER_MAP = 'https://www.simplicitygroup.com/'

const LEVELCAP_BROCHURE = 'https://oceanviewlife.my.salesforce.com/sfc/p/6g000005gt9s/a/Dm0000004H1C/vkXAPnkLEirSCD4ixkqBIUACGzeyl86VKP05hTpLlLw'
const LEVELCAP_SPEC = 'https://oceanviewlife.my.salesforce.com/sfc/p/6g000005gt9s/a/Pd00000386o5/XBj6gV1t4l0nZFM9zzRIm6qu0vas2T49NA70xYczdHQ'
/* LPL-approved LevelCap National / California rate-sheet PDFs are still pending.
   Both labels point at the rates hub until the approved files are supplied. */
const LEVELCAP_RATE_SHEET = RATES_HUB

const data = {
  partner: 'lpl',

  utility: {
    label: 'For LPL financial professionals',
    supportLabel: 'Distributed by Simplicity',
    navAria: 'LPL page sections',
    nav: [
      { label: 'Current Rates', anchor: 'lpl-rates' },
      { label: 'Products', anchor: 'lpl-products' },
      { label: 'Sales Resources', anchor: 'lpl-resources' },
      { label: 'Financial Strength', anchor: 'lpl-strength' },
      { label: 'Simplicity Support', anchor: 'lpl-support' },
    ],
    phone: { display: '855-805-7684', digits: '+18558057684' },
    link: { label: 'Find Your Wholesaler', href: SIMPLICITY_WHOLESALER_MAP },
  },

  hero: {
    eyebrow: 'LPL Financial Professionals',
    title: 'Current rates and resources for',
    titleAccent: 'LPL financial professionals.',
    subtitle: 'Oceanview LevelCap FIA, Harbourview FIA and Horizon MYGA are available to eligible LPL Financial Professionals through Simplicity Distributors. Find current LPL rates, product information and practical sales resources, and connect with your Simplicity team when you have a case to discuss.',
    ctaPrimary: 'View Current LPL Rates',
    ctaSecondary: 'Contact the Simplicity Sales Desk',
    ctaSecondaryHref: 'tel:+18558057684',
    image: 'assets/local/lpl/gen-x-cacuasian-couple-sitting-on-sail-boat-retirement-options-FIA-sm.webp',
    imageAlt: 'Couple relaxing on a sailboat',
    ratesAnchor: 'lpl-rates',
  },

  launch: {
    eyebrow: 'Now available through LPL',
    heading: 'Introducing Oceanview LevelCap™ FIA',
    subheadline: 'Your cap. Your term. Unchanged.',
    body: 'With LevelCap, the cap on three selected annual point-to-point index strategies is established at policy issue and remains unchanged for the full 5- or 7-year surrender charge period, provided funds remain in that\u00a0strategy.',
    supportingHeading: "Compare more than today's cap.",
    cta: { label: 'Explore LevelCap FIA', href: '#lpl-levelcap' },
    disclosure: 'Caps are not guaranteed rates of return. Indexed interest may be zero. Allocation restrictions apply.',
  },

  rates: {
    id: 'lpl-rates',
    eyebrow: 'Current LPL Rates',
    heading: 'See the rates and terms available today.',
    intro: 'Explore current LPL rate information for LevelCap FIA, Harbourview FIA and Horizon MYGA. Each offers a different approach to accumulation, with distinct guarantees, crediting strategies and contract provisions.',
    note: 'Confirm current rates, state availability and LPL eligibility with Simplicity before submitting business. Numbers, labels, effective dates and approved PDFs update together through one controlled workflow — if current LPL-approved sources are unconfirmed, no numeric table is shown.',
    groups: [
      {
        id: 'lpl-levelcap',
        product: 'LevelCap FIA',
        type: 'Fixed Indexed Annuity',
        coreLabel: 'Guaranteed caps on selected strategies for 5 or 7 years',
        rows: [],
        emptyNote: 'Review current guaranteed caps, additional crediting strategies and available surrender charge periods.',
        qualifier: 'Guaranteed caps are established at issue and remain level while funds remain in the selected strategy for the surrender charge period. Other rates may change.',
        links: [
          { label: 'View LevelCap FIA National Rate Sheet', href: LEVELCAP_RATE_SHEET },
          { label: 'View California LevelCap Rate Sheet', href: LEVELCAP_RATE_SHEET },
        ],
      },
      {
        id: 'lpl-fia',
        product: 'Harbourview FIA',
        type: 'Fixed Indexed Annuity',
        coreLabel: 'Special fixed strategy rates: Contract Year\u00a01\u00a0only',
        rows: [],
        emptyNote: 'Current LPL-approved FIA term rates are published in the linked rate sheet, with the effective date and "Contract Year 1 only" noted beside every displayed value. Terms shown in the supplied analysis (5, 7 and 10 years) require live availability confirmation.',
        qualifier: 'The special fixed strategy rates apply to Contract Year 1 only. Subsequent fixed rates are market-based and will likely be much lower. Index strategy caps and participation rates are crediting terms, not guaranteed returns.',
        links: [
          { label: 'View Harbourview FIA National Rate Sheet', href: FIA_RATE_NATIONAL },
          { label: 'View California FIA Rate Sheet', href: FIA_RATE_CA },
        ],
      },
      {
        id: 'lpl-horizon',
        product: 'Horizon MYGA',
        type: 'Multi-Year Guaranteed Annuity',
        coreLabel: 'Guaranteed interest rates for the selected initial guarantee period',
        band: 'Premium band shown with every displayed rate',
        strategy: 'Base / With Optional Free Partial Withdrawal Rider',
        rows: [],
        emptyNote: 'Current LPL-approved Horizon rates by premium band and rider election are published in the linked rate sheet, with the Horizon effective date. A band rate is never shown without identifying the band and rider selection. Approved 3-, 5-, 7- and 10-year terms require live availability confirmation.',
        qualifier: 'The applicable rate is guaranteed for the selected initial guarantee period when the policy is issued, subject to the contract and applicable rate provisions. The base contract does not include free partial withdrawals; the optional rider provides defined access and reduces the credited interest rate.',
        links: [
          { label: 'View Horizon MYGA National Rate Sheet', href: HORIZON_RATE_NATIONAL },
          { label: 'View California Horizon Rate Sheet', href: HORIZON_RATE_CA },
        ],
      },
    ],
  },

  products: {
    id: 'lpl-products',
    eyebrow: 'The Three Products',
    heading: 'Three products. Different roles in the conversation.',
    items: [
      {
        anchor: 'lpl-levelcap',
        name: 'LevelCap FIA',
        type: 'Fixed Indexed Annuity',
        headline: 'Certainty around the cap. Flexibility across other crediting choices.',
        paragraphs: [
          'LevelCap FIA offers index-linked accumulation potential with protection from market losses and a cap rate guarantee on three selected annual point-to-point index strategies: the S&P 500®, Nasdaq-100® and Russell 2000®.',
          'The cap is established at policy issue and remains unchanged throughout the selected 5- or 7-year surrender charge period, provided funds remain in that strategy. Additional crediting options offer flexibility, with rates subject to future declarations.',
        ],
        support: {
          heading: 'What stays the same. What can change.',
          body: 'Guaranteed Cap Strategies must be elected at application. Funds reallocated out cannot be moved back into any Guaranteed Cap Strategy during the surrender charge period. At the end of that period, remaining allocations transition to non-guaranteed cap strategies at then-current declared rates.',
          note: 'The cap is guaranteed. Indexed interest is not.',
        },
        consider: 'A client values index-linked growth potential and greater certainty around the crediting parameters of their annuity.',
        image: 'assets/local/lpl/asain-couple-holding-hands-in-the-ocean-with-duckie-floaties-laughing-life-annuity-retirement-plan-1-1536x1025.webp',
        imageAlt: 'LevelCap fixed indexed annuity',
        imageRight: true,
        links: [
          { label: 'View LevelCap FIA Brochure', href: LEVELCAP_BROCHURE },
          { label: 'View LevelCap FIA Product Specifications', href: LEVELCAP_SPEC },
          { label: 'Explore Current LevelCap Rates', href: RATES_HUB },
        ],
      },
      {
        name: 'Harbourview FIA',
        type: 'Fixed Indexed Annuity',
        headline: 'A compelling first-year fixed starting point, with more choices beyond Year 1.',
        paragraphs: [
          'Harbourview FIA protects against losses caused by negative index performance, subject to contract terms, while offering fixed and index-linked interest-crediting strategies. The special Contract Year 1 fixed rate offers a clear starting point; an informed decision also considers cap and participation options, the limits on interest crediting and how future rates can change.',
        ],
        consider: 'A client values protection from negative index performance and wants to evaluate several interest-crediting approaches, understanding the tradeoffs and limits.',
        image: 'assets/local/lpl/hispanic-couple-enjoying-a-day-out-on-the-harbour-retirement-solutions-1536x864.webp',
        imageAlt: 'Couple reviewing a retirement plan',
        imageRight: false,
        links: [
          { label: 'View Harbourview FIA Brochure', href: FIA_BROCHURE },
          { label: 'View Harbourview FIA Product Specifications', href: DOCS_SPECS },
          { label: 'Explore Current FIA Rates', href: RATES_HUB },
        ],
      },
      {
        name: 'Horizon MYGA',
        type: 'Multi-Year Guaranteed Annuity',
        headline: 'Know the guaranteed initial rate. Understand the withdrawal choice.',
        paragraphs: [
          'Horizon MYGA provides an interest rate guaranteed for the selected 3-, 5-, 7- or 10-year initial guarantee period. The base contract does not include free partial withdrawals. An optional rider, elected at application, permits qualifying withdrawals of up to 10% of contract value each calendar year, including Year 1, without surrender charges or an MVA. Selecting the rider lowers the credited interest rate; contract limits apply.',
          'After the initial guarantee period, the contract continues at interest rates declared annually by Oceanview, unless the owner takes another permitted action. It does not renew into another multi-year guarantee period. Withdrawals after the initial guarantee period are not subject to surrender charges or an MVA, subject to contract terms.',
        ],
        consider: 'A client values a known initial multi-year interest rate and can evaluate the tradeoff between a higher base rate and optional withdrawal access.',
        image: 'assets/local/lpl/three-generations-african-american-women-cooking-dinner-life-annuities-retirement-solutions-web-768x512.jpg',
        imageAlt: 'Family planning for the future',
        imageRight: true,
        links: [
          { label: 'View Horizon MYGA Brochure', href: HORIZON_BROCHURE },
          { label: 'View Horizon MYGA Product Specifications', href: DOCS_SPECS },
          { label: 'Explore Current Horizon Rates', href: RATES_HUB },
          { label: 'View Horizon MYGA Details', href: '#horizon-myga' },
        ],
      },
    ],
  },

  resources: {
    id: 'lpl-resources',
    eyebrow: 'Sales Resources',
    heading: 'Useful materials for the next client conversation.',
    featured: [
      {
        eyebrow: 'Sales Ideas & Tools',
        title: "Compare More Than Today's Cap.",
        body: "When evaluating a fixed indexed annuity, today's cap is only part of the decision. Understanding what is guaranteed, what can change and for how long can help Financial Professionals make more informed comparisons and set clearer client expectations.",
        cta: 'Explore the LevelCap FIA Conversation Guide',
        /* Conversation Guide asset not published yet — route to the product page. */
        href: '#levelcap',
      },
      {
        eyebrow: 'Rates That Keep Pace',
        title: 'Rates That Keep Pace',
        body: 'The opening FIA rate is only one part of a multi-year decision. Review Oceanview’s historical Harbourview renewal-cap experience, how renewal rates are reviewed and why past experience cannot predict future terms.',
        cta: 'View Rates That Keep Pace',
        href: '#renewal-rates',
      },
      {
        eyebrow: 'Oceanview Financial Strength',
        title: 'Oceanview Financial Strength',
        body: 'A concise, advisor-facing review of Oceanview’s AM Best Financial Strength Rating, financial resources, focused business, experienced leadership and assets supporting its insurance obligations.',
        cta: 'View Oceanview Financial Strength',
        href: '#about',
      },
    ],
    groups: [
      {
        heading: 'LevelCap FIA',
        items: [
          { label: 'Client Brochure', title: 'LevelCap FIA Client Brochure', href: LEVELCAP_BROCHURE },
          { label: 'Product Specifications', title: 'LevelCap FIA Product Specifications', href: LEVELCAP_SPEC },
          { label: 'Current Rate Sheet', title: 'LevelCap FIA Rate Sheet — National', href: LEVELCAP_RATE_SHEET },
          { label: 'Current Rate Sheet', title: 'LevelCap FIA Rate Sheet — California', href: LEVELCAP_RATE_SHEET },
        ],
      },
      {
        heading: 'Harbourview FIA',
        items: [
          { label: 'Client Brochure', title: 'Harbourview FIA Client Brochure', href: FIA_BROCHURE },
          { label: 'Product Specifications', title: 'Harbourview FIA Product Specifications', href: DOCS_SPECS },
          { label: 'Current Rate Sheet', title: 'Harbourview FIA Rate Sheet — National', href: FIA_RATE_NATIONAL },
          { label: 'Current Rate Sheet', title: 'Harbourview FIA Rate Sheet — California', href: FIA_RATE_CA },
        ],
      },
      {
        heading: 'Horizon MYGA',
        items: [
          { label: 'Client Brochure', title: 'Horizon MYGA Client Brochure', href: HORIZON_BROCHURE },
          { label: 'Product Specifications', title: 'Horizon MYGA Product Specifications', href: DOCS_SPECS },
          { label: 'Current Rate Sheet', title: 'Horizon MYGA Rate Sheet — National', href: HORIZON_RATE_NATIONAL },
          { label: 'Current Rate Sheet', title: 'Horizon MYGA Rate Sheet — California', href: HORIZON_RATE_CA },
        ],
      },
    ],
    note: 'For LPL-specific application forms, requirements and submission guidance, contact Simplicity. Application support belongs to the approved Simplicity/LPL workflow — not a generic Oceanview portal or lead form.',
  },

  strength: {
    id: 'lpl-strength',
    eyebrow: 'Why Oceanview',
    heading: 'A strong rate starts the conversation. The company behind it matters too.',
    body: 'Oceanview Life and Annuity Company focuses on fixed and fixed indexed annuities and the long-term obligations that come with them.',
    rating: {
      value: 'A (Excellent)',
      label: 'AM Best Financial Strength Rating',
      outlook: 'Stable',
      date: 'February 11, 2026',
      rank: 'Third highest of 15 possible financial strength rating categories.',
    },
    note: 'An AM Best rating is an opinion, is subject to change and does not guarantee future claims payment. Guarantees are subject to Oceanview’s claims-paying ability.',
    cta: 'Review Oceanview Financial Strength',
    href: '#about',
  },

  support: {
    id: 'lpl-support',
    eyebrow: 'Simplicity Support',
    heading: 'Have a case in mind? Start with Simplicity.',
    intro: "LevelCap FIA, Harbourview FIA and Horizon MYGA are available to eligible LPL Financial Professionals through Simplicity Distributors. Whether you're evaluating a client opportunity, comparing products or preparing an application, the Simplicity team can help you move forward.",
    panels: [
      {
        label: 'Simplicity',
        name: 'Simplicity Sales Desk',
        body: 'For product availability, current rates, product comparisons, case consultation and application support, contact the Simplicity Sales Desk.',
        phone: { display: '855-805-7684', digits: '+18558057684' },
        map: { label: 'Find Your Simplicity Wholesaler', href: SIMPLICITY_WHOLESALER_MAP },
        footnote: 'Same Simplicity routing applies at the top and bottom of this page. No generic Oceanview lead form is used for LPL case inquiries.',
      },
    ],
    closing: 'Confirm applicable LPL requirements with Simplicity before submitting an application.',
  },

  disclosures: {
    audience: 'For financial professional use only. Not for public distribution.',
    paragraphs: [
      'Oceanview products, features, terms, rates, guarantees and availability are subject to applicable contracts, state approvals and LPL/Simplicity distribution requirements. Rates are subject to change. Review the current approved product and rate materials before submitting business.',
      'Annuities are long-term insurance products, not bank deposits and are not insured by the FDIC or any other federal government agency. Guarantees depend on the claims-paying ability of the issuing insurance company. Withdrawals may result in surrender charges, a Market Value Adjustment, taxes or other contract consequences, as applicable.',
    ],
    pending: 'Current Compliance-approved LPL-specific policy-form, rating, index-licensor and product disclosures still need to be added before publication. No bracketed placeholder copy is shown on this page.',
  },

  cta: {
    eyebrow: 'Simplicity Support',
    title: 'Have a case to discuss?',
    titleAccent: 'Simplicity can help.',
    body: 'Call the Simplicity Sales Desk for availability, current rates, product materials and application support. The same routing applies at the top and bottom of this page.',
    actions: [
      { label: 'Call Simplicity', href: 'tel:+18558057684', variant: 'mint' },
      { label: 'Find Your Simplicity Wholesaler', href: SIMPLICITY_WHOLESALER_MAP, variant: 'ghost-light' },
    ],
  },
}

export default function LPLLandingPage() {
  return <PartnerMicrosite data={data} />
}
