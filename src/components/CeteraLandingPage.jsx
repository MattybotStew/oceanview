import PartnerMicrosite from './PartnerMicrosite.jsx'

/* ─────────────────────────────────────────────────────────────────────────────
   Cetera microsite — 2026-10-29 staging refinement
   Copy: Oceanview_Cetera_Microsite_Staging_Refinement_Copy_Design_Handoff_2026-10-28

   RELEASE DEPENDENCIES (do not ship until resolved)
   • Rate values are intentionally withheld — no Cetera-approved, effective-dated
     source has been supplied. Insert `rows` on a group once Product/NFG/Cetera
     confirm terms, premium bands, strategies, states and effective dates.
   • National/California rate-sheet links currently resolve to the internal rates
     hub. Replace with the current Cetera-approved National and CA files.
   • Brochure/spec links resolve to the internal document library; replace with
     the current approved Cetera product assets.
   • NFG and Cetera must approve contact responsibilities, inboxes, phone and
     partner-brand use. NFG logo is not present in this repo — add the supplied
     artwork inside the NFG panel only, intact and legible.
   ──────────────────────────────────────────────────────────────────────────── */

const RATES_HUB = '#client-resources?tab=rates'
const DOCS_BROCHURES = '#brochures?tab=brochures'
const DOCS_SPECS = '#brochures?tab=specs'

const data = {
  partner: 'cetera',

  utility: {
    label: 'For Cetera financial professionals',
    supportLabel: 'Wholesaling support: NFG Brokerage',
    navAria: 'Cetera page sections',
    nav: [
      { label: 'Current Rates', anchor: 'cetera-rates' },
      { label: 'Products', anchor: 'cetera-products' },
      { label: 'Sales Resources', anchor: 'cetera-resources' },
      { label: 'Financial Strength', anchor: 'cetera-strength' },
      { label: 'Get Support', anchor: 'cetera-support' },
    ],
    phone: { display: '801-568-2626', digits: '+18015682626' },
    email: 'annuitysolutions@cetera.com',
  },

  hero: {
    eyebrow: 'Cetera Financial Professionals',
    title: 'Current rates and resources for',
    titleAccent: 'Cetera financial professionals.',
    subtitle: 'Harbourview MYGA, Harbourview FIA and CapLock FIA are available to eligible Cetera financial professionals.',
    productsLine: 'Review current Cetera-approved rates, product materials and practical sales resources, then connect with the right team when you have a case to discuss.',
    ctaPrimary: 'View Current Cetera Rates',
    ctaSecondary: 'Contact NFG Brokerage',
    ctaSecondaryHref: 'mailto:annuityquotes@nfgbrokerage.com?subject=Cetera%20%7C%20Oceanview%20annuity%20question',
    contactLine: 'For Cetera platform or sales questions, contact Cetera Annuity Solutions.',
    contactEmail: 'annuitysolutions@cetera.com',
    image: 'assets/local/cetera/oceanview-retirement-solutions-african-american-family-multi-generational-cooking-dinner-copy-1536x1025.webp',
    imageAlt: 'Financial professional reviewing retirement options with a client',
    ratesAnchor: 'cetera-rates',
  },

  rates: {
    id: 'cetera-rates',
    eyebrow: 'Current Cetera Rates',
    heading: 'See the rates and terms available today.',
    intro: 'Rates play different roles across these three products. The important distinction is what is guaranteed, for how long, and what may change under the contract.',
    note: 'Confirm current rates, applicable state and product availability, and Cetera eligibility before submitting business. Rates and crediting terms are subject to change unless specifically guaranteed under the contract.',
    groups: [
      {
        id: 'cet-myga',
        product: 'Harbourview MYGA',
        type: 'Multi-Year Guaranteed Interest',
        coreLabel: 'Guaranteed interest for selected initial period.',
        band: 'Premium band set by Cetera approval',
        rows: [],
        emptyNote: 'Current Cetera-approved MYGA rates are published in the linked rate sheets. A partial table is not shown because terms, premium bands and availability vary by state and approval.',
        qualifier: 'The applicable interest rate is guaranteed for the selected initial guarantee period at issue, subject to the contract. Available terms, premium bands and features may vary by state and Cetera approval.',
        links: [
          { label: 'View Full Harbourview MYGA Rate Sheet', href: RATES_HUB },
          { label: 'View California MYGA Rates', href: RATES_HUB },
        ],
      },
      {
        id: 'cet-fia',
        product: 'Harbourview FIA',
        type: 'Special Fixed Strategy',
        coreLabel: 'Special fixed strategy: Contract Year 1 only.',
        rows: [],
        emptyNote: 'Current Cetera-approved FIA rates and first-year fixed strategy rates are published in the linked rate sheets.',
        qualifier: 'Special fixed strategy rates apply to Contract Year 1 only. Subsequent fixed rates are market-based and will likely be much lower. Other indexed crediting strategies have caps, participation rates or other limits; they are not guaranteed rates of return.',
        links: [
          { label: 'View Full Harbourview FIA Rate Sheet', href: RATES_HUB },
          { label: 'View California FIA Rates', href: RATES_HUB },
        ],
      },
      {
        id: 'cet-caplock',
        product: 'CapLock FIA',
        type: 'Cap Rate Guarantee Strategies',
        coreLabel: 'Guaranteed cap, not guaranteed interest.',
        strategy: 'Eligible Cap Rate Guarantee Strategies',
        rows: [],
        emptyNote: 'Current Cetera-approved 5-year and 7-year guaranteed caps are published in the linked rate sheets. Both terms are shown only if verified for Cetera.',
        qualifier: 'For a selected Cap Rate Guarantee Strategy, the cap established at issue remains unchanged through the applicable surrender-charge period while funds remain allocated to that strategy. The cap is not a guaranteed return, and indexed interest is not guaranteed.',
        links: [
          { label: 'View Full CapLock FIA Rate Sheet', href: RATES_HUB },
          { label: 'View California CapLock Rates', href: RATES_HUB },
        ],
      },
    ],
  },

  products: {
    id: 'cetera-products',
    eyebrow: 'The Three Products',
    heading: 'Three products. Different client conversations.',
    intro: 'Each product answers a different question about certainty, choice and time horizon.',
    items: [
      {
        name: 'Harbourview MYGA',
        type: 'Multi-Year Guaranteed Annuity',
        headline: 'A known rate for a defined period.',
        description: 'Harbourview MYGA provides a guaranteed interest rate for a selected initial guarantee period, with no direct exposure to stock-market fluctuations. The decision is about matching the guarantee period and withdrawal provisions to the client’s time horizon and need for certainty.',
        consider: 'A portion of retirement savings has a defined time horizon, and the client values predictable interest while understanding the applicable withdrawal limitations.',
        image: 'assets/local/cetera/hispanic-couple-enjoying-a-day-out-on-the-harbour-retirement-solutions-1536x864.webp',
        imageAlt: 'Family planning their retirement together',
        imageRight: false,
        links: [
          { label: 'View Harbourview MYGA Brochure', href: DOCS_BROCHURES },
          { label: 'View Product Specifications', href: DOCS_SPECS },
          { label: 'View Current Rates', href: RATES_HUB },
        ],
      },
      {
        name: 'Harbourview FIA',
        type: 'Fixed Indexed Annuity',
        headline: 'A compelling first year. More choices beyond it.',
        description: 'Harbourview FIA offers a special fixed interest strategy for Contract Year 1 alongside multiple indexed interest-crediting approaches. The client can evaluate caps, participation rates and other strategies while remaining protected from losses caused by negative index performance, subject to the contract. Future crediting terms may change.',
        consider: 'The client wants to evaluate principal protection from negative index performance and several ways of crediting interest, with clear expectations about caps, participation limits and renewals.',
        image: 'assets/local/cetera/gen-x-cacuasian-couple-sitting-on-sail-boat-retirement-options-FIA-sm.webp',
        imageAlt: 'Couple reviewing a retirement plan',
        imageRight: true,
        links: [
          { label: 'View Harbourview FIA Brochure', href: DOCS_BROCHURES },
          { label: 'View Product Specifications', href: DOCS_SPECS },
          { label: 'View Current Rates', href: RATES_HUB },
        ],
      },
      {
        name: 'CapLock FIA',
        type: 'Fixed Indexed Annuity',
        headline: 'Your cap. Your term. Locked.',
        description: 'CapLock FIA lets clients select eligible Cap Rate Guarantee Strategies at application. For those strategies, the cap established at issue stays in place for the applicable surrender-charge period while funds remain allocated. That gives greater certainty around one important crediting term — not a guarantee of indexed interest.',
        stays: 'The selected guaranteed cap, subject to the contract and continued allocation.',
        changes: 'Index performance, credited interest and terms for non-guaranteed strategies.',
        consider: 'The client wants to know more about the cap that will apply to an eligible indexed strategy over time, and understands that interest credits and access remain subject to the contract.',
        image: 'assets/local/cetera/three-caucasian-women-laughing-retirement-investment-vintage-768x512.webp',
        imageAlt: 'Couple walking and planning ahead',
        imageRight: false,
        links: [
          { label: 'View CapLock FIA Brochure', href: DOCS_BROCHURES },
          { label: 'View Product Specifications', href: DOCS_SPECS },
          { label: 'View Current Rates', href: RATES_HUB },
        ],
      },
    ],
  },

  resources: {
    id: 'cetera-resources',
    eyebrow: 'Sales Resources + Product Materials',
    heading: 'Useful materials for the next client conversation.',
    featured: [
      {
        eyebrow: 'Rates That Keep Pace',
        title: 'Rates That Keep Pace',
        body: 'The opening FIA rate is only part of a multi-year decision. Review Oceanview’s historical Harbourview renewal-cap experience, how renewal rates are reviewed and why past experience cannot predict future terms.',
        cta: 'View Rates That Keep Pace',
        href: '#renewal-rates',
      },
      {
        eyebrow: 'Oceanview Financial Strength',
        title: 'Oceanview Financial Strength',
        body: 'A concise review of Oceanview’s AM Best Financial Strength Rating, financial resources, focused fixed-annuity business, experienced leadership and the assets supporting its insurance obligations.',
        cta: 'View Oceanview Financial Strength',
        href: '#about',
      },
    ],
    groups: [
      {
        heading: 'Harbourview MYGA',
        items: [
          { label: 'Client Brochure', title: 'Harbourview MYGA Client Brochure', href: DOCS_BROCHURES },
          { label: 'Product Specifications', title: 'Harbourview MYGA Product Specifications', href: DOCS_SPECS },
          { label: 'Current Rate Sheet', title: 'Harbourview MYGA Rate Sheet — National', href: RATES_HUB },
          { label: 'Current Rate Sheet', title: 'Harbourview MYGA Rate Sheet — California', href: RATES_HUB },
        ],
      },
      {
        heading: 'Harbourview FIA',
        items: [
          { label: 'Client Brochure', title: 'Harbourview FIA Client Brochure', href: DOCS_BROCHURES },
          { label: 'Product Specifications', title: 'Harbourview FIA Product Specifications', href: DOCS_SPECS },
          { label: 'Current Rate Sheet', title: 'Harbourview FIA Rate Sheet — National', href: RATES_HUB },
          { label: 'Current Rate Sheet', title: 'Harbourview FIA Rate Sheet — California', href: RATES_HUB },
        ],
      },
      {
        heading: 'CapLock FIA',
        items: [
          { label: 'Client Brochure', title: 'CapLock FIA Client Brochure', href: DOCS_BROCHURES, emphasis: true },
          { label: 'Product Specifications', title: 'CapLock FIA Product Specifications', href: DOCS_SPECS },
          { label: 'Current Rate Sheet', title: 'CapLock FIA Rate Sheet — National', href: RATES_HUB },
          { label: 'Current Rate Sheet', title: 'CapLock FIA Rate Sheet — California', href: RATES_HUB },
        ],
      },
    ],
    note: 'Need a current illustration, approved application forms or help with a case? Contact NFG Brokerage. Cetera platform questions should go to Cetera Annuity Solutions.',
  },

  strength: {
    id: 'cetera-strength',
    eyebrow: 'Financial Strength',
    heading: 'A strong rate starts the conversation. The company behind it matters too.',
    body: 'Oceanview Life and Annuity Company focuses on fixed and fixed indexed annuities and the long-term insurance obligations that come with them.',
    rating: {
      value: 'A (Excellent)',
      label: 'AM Best Financial Strength Rating',
      outlook: 'Stable',
      date: 'February 11, 2026',
      rank: 'Third highest of 15 possible Financial Strength Rating categories.',
    },
    note: 'AM Best ratings are opinions, are subject to change and do not guarantee future claims payment. Annuity guarantees depend on Oceanview’s claims-paying ability.',
    cta: 'Review Oceanview Financial Strength',
    href: '#about',
  },

  support: {
    id: 'cetera-support',
    eyebrow: 'Cetera + NFG Support',
    heading: 'Know who to contact when you have a case.',
    intro: 'Oceanview works with NFG Brokerage for wholesaling support to Cetera financial professionals. Contact the team that can help with your specific question.',
    panels: [
      {
        label: 'NFG Brokerage',
        name: 'Product + wholesaling support',
        body: 'For CapLock FIA product questions, illustrations or wholesaling assistance — and help navigating Oceanview product information — contact NFG Brokerage.',
        email: 'annuityquotes@nfgbrokerage.com',
        subject: 'Cetera | Oceanview annuity question',
        phone: { display: '801-568-2626', digits: '+18015682626' },
        footnote: 'General page email uses a general Cetera/Oceanview subject. CapLock-specific subjects are used only from CapLock-specific actions. NFG is the wholesaling contact, not the insurer.',
      },
      {
        label: 'Cetera Annuity Solutions',
        name: 'Platform + sales support',
        body: 'For Cetera platform questions, sales support and applicable firm requirements, contact the Cetera Sales Desk.',
        email: 'annuitysolutions@cetera.com',
        subject: 'Cetera | Oceanview platform question',
        footnote: 'Confirm current Cetera approvals, suitability, application and submission requirements before placing business.',
      },
    ],
  },

  disclosures: {
    audience: 'For financial professional use only. Not for distribution to the general public.',
    paragraphs: [
      'Harbourview MYGA, Harbourview FIA and CapLock FIA are issued by Oceanview Life and Annuity Company. Product features, rates, guarantees, policy forms, surrender provisions and availability vary by state, contract and Cetera approval. Review current approved product information before submitting an application.',
      'Annuities are long-term insurance products, not bank deposits, and are not insured by the FDIC or any other federal government agency. Withdrawals and surrenders may be affected by charges, market value adjustments, taxes and other contract terms. Guarantees depend on the claims-paying ability of the issuing insurer.',
    ],
    pending: 'Final Cetera-specific policy-form, guaranteed-cap-strategy, index-licensor, state-availability and rating disclosures require Compliance approval before publication.',
  },

  cta: {
    eyebrow: 'Get Support',
    title: 'Have a case to discuss?',
    titleAccent: 'Start with the right team.',
    body: 'NFG Brokerage handles Oceanview product and wholesaling questions for Cetera financial professionals. Cetera Annuity Solutions handles platform and sales support.',
    actions: [
      { label: 'Email NFG Brokerage', href: 'mailto:annuityquotes@nfgbrokerage.com?subject=Cetera%20%7C%20Oceanview%20annuity%20question', variant: 'mint' },
      { label: 'Call NFG Brokerage', href: 'tel:+18015682626', variant: 'ghost-light' },
      { label: 'Email Cetera Annuity Solutions', href: 'mailto:annuitysolutions@cetera.com?subject=Cetera%20%7C%20Oceanview%20platform%20question', variant: 'ghost-light' },
    ],
  },
}

export default function CeteraLandingPage() {
  return <PartnerMicrosite data={data} />
}
