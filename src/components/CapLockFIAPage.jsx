import ProductDetailPage from './ProductDetailPage.jsx'

const PRODUCT = {
  heroLocalLayout: true,
  heroMobilePadding: 58,
  hideSidebarCta: true,
  currentRates: {
    eyebrow: "Current rates",
    heading: "Current CapLock FIA Rates",
    sub: "Declared cap for the S&P 500 Cap Rate Guarantee strategy.",
    terms: ["5-Year", "7-Year"],
    ratesByTerm: { "5-Year": "9.60%", "7-Year": "9.55%" },
    detail: "Guaranteed cap rates for the selected Cap Rate Guarantee Strategy.",
    effectiveDate: "Effective 2026-11-20. Eligible states: not confirmed.",
  },

  category: "Fixed Indexed Annuity",
  categoryShort: "CapLock™ FIA",
  name: "Oceanview CapLock™ Fixed Indexed Annuity",
  heroTitle: "Your cap. Your term. Locked.",
  heroSubtitle: "CapLock provides greater certainty for selected Cap Rate Guarantee strategies by keeping the declared cap rate unchanged for the entire surrender-charge period.",
  tagline: "Your cap. Your term. Locked. CapLock provides greater certainty for selected Cap Rate Guarantee strategies by keeping the declared cap rate unchanged for the entire surrender-charge period.",
  image: "assets/local/caplock/hero-woman-biking-thailand.webp",
  heroCtaLabel: "View Current Rates",
  heroPrimaryId: "current-rates",
  heroCtaSecondary: "Download Brochure",
  heroSecondaryHash: "brochures",

  whatIs: {
    eyebrow: "Product overview",
    heading: "What is CapLock FIA?",
    paragraphs: [
      "Oceanview CapLock is a fixed indexed annuity. You choose a 5-year or 7-year surrender charge period and allocate premium among index strategies and a fixed account.",
      "On a Cap Rate Guarantee strategy, the cap is declared once at issue and stays in place for that surrender charge period. Index-linked interest, if any, is credited up to that cap. A down or flat index year credits zero. Your premium is protected from market loss; the cap does not promise a credit.",
    ],
  },

  lockSplit: {
    eyebrow: "What CapLock locks",
    heading: "Guaranteed vs not guaranteed",
    guaranteed: { title: "Guaranteed — the cap", body: "The cap rate on a Cap Rate Guarantee strategy is declared once at issue and does not reset each year during the surrender charge period." },
    notGuaranteed: { title: "Not guaranteed — the outcome", body: "Index performance is not guaranteed. Indexed interest can be zero in a down or flat year. The cap limits the credit. It does not promise a credit." },
  },

  howItWorks: {
    eyebrow: "How CapLock works",
    heading: "Five steps",
    steps: [
      "Choose a 5- or 7-year term and allocate your premium.",
      "Select a Cap Rate Guarantee strategy, another crediting strategy, or the fixed account.",
      "Each year, index change is measured on that strategy’s method.",
      "Interest is credited up to the locked cap. A negative index year credits zero.",
      "At the end of the surrender period, Guaranteed Cap funds move to non-guaranteed strategies at then-current rates.",
    ],
  },

  simpleExample: {
    eyebrow: "Illustration",
    heading: "A simple example",
    sub: "Shown with a 9% cap. This is not a projection and not the current rate.",
    scenarios: [
      { title: "Index +5%", body: "Credit 5%. The gain is under the cap." },
      { title: "Index +14%", body: "Credit 9%. The gain stops at the cap." },
      { title: "Index flat or down", body: "Credit 0%. The floor is zero." },
    ],
  },

  whyGuaranteedCap: {
    eyebrow: "Why it exists",
    heading: "Why a guaranteed cap matters",
    sub: "On many indexed strategies the cap can be declared again each year. CapLock’s Cap Rate Guarantee strategies do not reset the cap during the surrender charge period.",
    worthExploring: {
      heading: "When CapLock may be worth exploring",
      intro: "You may value…",
      bullets: [
        "Knowing the cap on a Cap Rate Guarantee strategy for the full 5- or 7-year surrender charge period.",
        "Principal protection with a zero floor when the index is flat or down.",
        "A choice of S&P 500, Nasdaq-100, and Russell 2000 Cap Rate Guarantee strategies, plus other strategies and a fixed account.",
        "Penalty-free access of up to 10% of contract value each year after year one, and a death benefit equal to account value.",
      ],
    },
  },

  capDistinction: {
    complianceLabel: "Important distinction",
    heading: "The cap is guaranteed. Indexed interest is not.",
    body: "Guaranteeing the cap means the limit on how much index-linked interest can be credited does not change during the surrender charge period. It does not mean interest will be credited, and it does not mean the index will rise.",
    protection: {
      title: "Protection",
      body: "Negative index performance does not reduce contract premium. The interest floor on these strategies is zero.",
    },
    tradeoff: {
      title: "Tradeoff",
      body: "Gains above the cap are not credited. In a year the index does not rise enough, indexed interest can be zero even though the cap itself is locked.",
    },
  },

  allocationWarning: {
    eyebrow: "Allocation warning",
    heading: "You cannot move back into a Cap Rate Guarantee strategy",
    body: "Cap Rate Guarantee funds are available only at application. Once you have moved out of a Cap Rate Guarantee strategy, you cannot move back into it. The same limit is listed under key terms. This callout is the decision point before that row.",
    questions: [
      "Consider: can you leave the allocation in place for the surrender charge period?",
      "Consider: are you comfortable that indexed interest can be zero?",
    ],
  },

  stats: [
    { value: "$20K",          label: "Min. Premium",        sectionId: 'key-terms'           },
    { value: "5 & 7",         label: "Term Options (Yrs)",  sectionId: 'key-terms'           },
    { value: "10%",           label: "Free Withdrawal/Yr",  sectionId: 'key-terms'           },
    { value: "3",             label: "Locked Indexes",      sectionId: 'crediting-strategies' },
    { value: "A (Excellent)", label: "A.M. Best Rating"                                      },
  ],

  contractProvides: {
    eyebrow: "Why CapLock™ FIA",
    heading: "What your contract provides",
    sub: "Six core protections and benefits built into every CapLock FIA contract.",
    items: [
      { title: "Locked Cap Rate Guarantee", body: "Cap rates for Guaranteed Cap strategies are declared once at policy issue and remain fixed for your entire surrender charge period — no annual resets." },
      { title: "Premium Protection",        body: "Your contract premium is 100% principal protected against market downturns. Negative index performance results in zero interest — your floor is zero." },
      { title: "Growth Potential",          body: "Pursue index-linked growth based on the performance of external market indexes, subject to your selected cap or participation rate." },
      { title: "Access to Funds",           body: "After year one, access up to 10% of your contract value each year, penalty-free. RMDs are also available after the first contract year." },
      { title: "Wealth Transfer",           body: "Full contract value is available to your beneficiaries, penalty free at death, with spousal continuation option." },
      { title: "Tax Deferral",              body: "Defer taxes on contract growth, allowing for compounding accumulation until you choose to access funds." },
    ],
    download: { title: "CapLock FIA Product Overview", sub: "Summary brochure with all contract details" },
  },

  creditingStrategies: {
    eyebrow: "Crediting Strategies",
    heading: "Choose your growth approach",
    sub: "Select from Guaranteed Cap strategies — where your cap rate is locked at issue — or standard index strategies with annually declared rates.",
    tabs: [
      {
        label: "S&P 500",
        strategies: [
          { name: "Annual Point-to-Point with Cap Rate Guarantee",         term: "Guaranteed Cap" },
          { name: "Annual Point-to-Point with Cap Rate",                   term: "1-Year Term"    },
          { name: "Annual Point-to-Point with Participation Rate",         term: "1-Year Term"    },
          { name: "2-Year Point-to-Point with Participation Rate",         term: "2-Year Term"    },
          { name: "Monthly Average Annual Point-to-Point with Cap Rate",   term: "1-Year Term"    },
          { name: "Daily Risk Control 5% — Participation Rate",            term: "Risk-Controlled"},
          { name: "Daily Risk Control 10% — Participation Rate",           term: "Risk-Controlled"},
        ],
      },
      {
        label: "Nasdaq-100",
        strategies: [
          { name: "Annual Point-to-Point with Cap Rate Guarantee",         term: "Guaranteed Cap" },
          { name: "Annual Point-to-Point with Cap Rate",                   term: "1-Year Term"    },
          { name: "Annual Point-to-Point with Participation Rate",         term: "1-Year Term"    },
        ],
      },
      {
        label: "Russell 2000",
        strategies: [
          { name: "Annual Point-to-Point with Cap Rate Guarantee",         term: "Guaranteed Cap" },
          { name: "Annual Point-to-Point with Cap Rate",                   term: "1-Year Term"    },
          { name: "Annual Point-to-Point with Participation Rate",         term: "1-Year Term"    },
        ],
      },
      {
        label: "Fixed Interest",
        strategies: [
          { name: "Fixed Interest Rate",                                   term: "Annual"         },
        ],
      },
    ],
  },

  keyTerms: {
    eyebrow: "Contract Features",
    heading: "Key terms and specifications",
    sub: "Core parameters of the CapLock Fixed Indexed Annuity contract.",
    items: [
      { label: "Minimum Premium",          value: "$20,000 (qualified and non-qualified accounts)" },
      { label: "Issue Ages — 5-Year",      value: "Up to Age 89 + 364 days (non-qualified and qualified assets)" },
      { label: "Issue Ages — 7-Year",      value: "Up to Age 84 + 364 days (non-qualified and qualified assets)" },
      { label: "Term Options",             value: "5 and 7 years" },
      { label: "Free Withdrawals",         value: "10% of Contract Value on or after first contract anniversary. Minimum withdrawal amount: $250. RMDs also available after first year without surrender charges." },
      { label: "Cap Rate Guarantee Funds", value: "Available only at time of application. If a client reallocates out of a Cap Rate Guarantee Fund, they cannot reallocate back." },
      { label: "Death Benefit",            value: "Account Value (no MVA or Surrender Charges), or Spousal Continuation option" },
      { label: "Free Look Period",         value: "20 days to cancel your contract. Upon cancellation, your full purchase payment is returned. Some states allow 30 days." },
      { label: "Market Value Adjustment",  value: "A positive or negative adjustment based on the interest rate environment at time of withdrawal. Applies to withdrawals exceeding the 10% free withdrawal before end of the surrender charge period. Does not apply to death benefit, 10% free withdrawals, or annuitization. Not applicable in California." },
      { label: "Post-Surrender Transition", value: "After the surrender charge period, funds in Guaranteed Cap strategies automatically transition to non-guaranteed cap strategies at then-current declared rates." },
    ],
    download: { title: "Download Full Spec Sheet", sub: "Complete contract specifications and state availability" },
  },

  surrenderSchedule: {
    eyebrow: "Surrender Charges",
    heading: "Surrender charge schedule",
    sub: "Surrender charges apply to withdrawals exceeding the annual 10% free withdrawal allowance during the surrender charge period.",
    terms: ["5-Year", "7-Year"],
    rows: [
      { year: 1, charges: ["9%", "9%"] },
      { year: 2, charges: ["8%", "8%"] },
      { year: 3, charges: ["7%", "7%"] },
      { year: 4, charges: ["6%", "6%"] },
      { year: 5, charges: ["5%", "5%"] },
      { year: 6, charges: [null, "4%"] },
      { year: 7, charges: [null, "3%"] },
    ],
    footnote: "*Surrender charges apply to amounts withdrawn beyond the 10% free withdrawal allowance. A Market Value Adjustment (MVA) may also apply. MVA does not apply in California.",
  },

  riders: {
    eyebrow: "Riders",
    heading: "Built-in benefit provisions",
    sub: "The following riders are included at no additional charge, activated after the first contract anniversary.",
    items: [
      { title: "Nursing Home Confinement No Charge", titleStyle: { lineHeight: "23.1px" }, body: "After the first contract anniversary, if the contract owner is confined to a nursing home for at least 90 consecutive days (or 90 days with no more than a 6-month break), any applicable MVA or surrender charges are waived on any withdrawal. Confinement must be medically necessary and prescribed by a qualified physician. Proof required during or within 90 days of confinement." },
      { title: "Terminal Illness No Charge", titleStyle: { lineHeight: "23.1px" },         body: "After the first contract anniversary, if the contract owner is terminally ill and not expected to live more than 12 months, any applicable MVA and surrender charges are waived on any withdrawal. Terminal illness must be diagnosed by a qualified physician after the contract's issue date." },
    ],
    footnote: "*Waiver of surrender and MVA charges based on final review of claim.",
  },

  surrenderOptions: {
    eyebrow: "Terms",
    heading: "End of surrender charge period",
    sub: "Options available to you when the surrender charge period concludes.",
    items: [
      { title: "Reallocate Among Crediting Strategies", body: "Choose to reallocate your contract value across any of the available crediting strategies at current declared rates. Note: Guaranteed Cap strategies are only available at original policy issue." },
      { title: "Full Withdrawal",                       body: "Withdraw the full account value without surrender charges or Market Value Adjustment." },
      { title: "Elect an Income Option",                body: "Begin receiving income payments through one of the available settlement options." },
      { title: "Spousal Continuation",                  body: "For jointly owned contracts or a single-owner contract with a sole spouse beneficiary: in the event of death, the surviving spouse may assume all rights to the initial agreement, maintain tax-deferred status, and choose beneficiaries. Subject to certain conditions." },
    ],
    footnote: "*For most states, CapLock FIA Policy Form: ICC21OLASFIACLK. Product features, options, form numbers, and availability may vary by state. Not available in New York or Vermont. This is a brief description meant for informational purposes only. Not individualized investment or financial advice.",
  },

  incomeOptions: {
    eyebrow: "Settlement Options",
    heading: "Income payment options",
    sub: "The CapLock FIA can provide an income stream for a term of your choosing, including for the rest of your life.",
    items: [
      { title: "Life Only",                       body: "Equal monthly payments for the annuitant's remaining lifetime. Payments end with the payment due just before the annuitant's death." },
      { title: "Life with 10-Year Period Certain", body: "Equal monthly payments for the greater of 120 months or the annuitant's remaining lifetime — ensuring at least 10 years of payments regardless of when the annuitant passes." },
      { title: "Joint and Last Survivor",          body: "Payments continue during the lifetime of the annuitant and a designated second person. If both pass within 120 monthly periods of payments beginning, the remaining guaranteed payments continue to the beneficiary." },
    ],
    disclaimer: "*Once annuity payments have begun, no changes can be made. Product features and availability may vary by state. Not available in New York or Vermont. ANNUITIES ARE PRODUCTS OF THE INSURANCE INDUSTRY AND NOT GUARANTEED BY ANY BANK NOR INSURED BY FDIC OR NCUA/NCUSIF. MAY LOSE VALUE. NO BANK/CREDIT UNION GUARANTEE. NOT A DEPOSIT. NOT INSURED BY ANY FEDERAL GOVERNMENT AGENCY. MAY ONLY BE OFFERED BY A LICENSED INSURANCE AGENT. GUARANTEES ARE SUBJECT TO THE CLAIM-PAYING ABILITY OF THE ISSUING INSURANCE COMPANY. Oceanview Life and Annuity Company, 1331 17th St., Suite 1050, Denver, CO 80202. © 2026 Oceanview Life and Annuity Company. All Rights Reserved.",
    disclaimerStyle: { fontSize: 12, lineHeight: "19.2px" },
  },

  importantInfo: [
    "Guarantees are based on the claims-paying ability of the issuing insurance company. The Single Premium Fixed Indexed Annuity Contract [ICC19 OLA FIA], or variations of such are issued by Oceanview Life and Annuity Company (d/b/a Oceanview Life and Annuity Insurance Company in California). May not be available in all states. Not available in the state of New York or North Carolina. Product features, limitations and availability may vary.",
    "OCEANVIEW ANNUITIES ARE PRODUCTS OF THE INSURANCE INDUSTRY AND NOT GUARANTEED BY ANY BANK NOR INSURED BY THE FDIC OR NCUA/NCUSIF OR ANY OTHER FEDERAL GOVERNMENTAL AGENCY. MAY LOSE VALUE. NO BANK/CREDIT UNION GUARANTEE. NOT A DEPOSIT. MAY ONLY BE OFFERED BY A LICENSED INSURANCE AGENT. GUARANTEES ARE SUBJECT TO THE CLAIM PAYING ABILITY OF THE ISSUING INSURANCE COMPANY.",
    "Annuities issued by Oceanview Life and Annuity Company, 1331 17th Street, Suite 1050, Denver, CO 80202. In California, doing business as Oceanview Life and Annuity Insurance Company www.oceanviewlife.com.",
    "Annuities are generally designed as long-term retirement solutions and have certain limitations. They are generally not intended to replace emergency funds, serve as income for day-to-day expenses, or support short-term savings goals. Please refer to the contract for complete details, including features, limitations, and charges.",
    "A.M. Best Rating as of February, 11, 2026, is subject to change. A (Excellent) rating is third highest of fifteen possible rating classes for financial strength. The outlook assigned to these Credit Ratings is stable.",
    "This material is a general description intended for general public, educational use. Oceanview Life and Annuity Company is not providing investment advice for any individual or in any individual situation, and therefore nothing in this correspondence should be read as such.",
    "Neither Oceanview Life and Annuity Company nor any of its representatives may provide tax or legal advice. Clients should consult their own qualified tax or legal advisors.",
    "Withdrawals in excess of any Free Partial Withdrawal amounts are subject to a Surrender Charge and Market Value Adjustment (MVA). The MVA may have the effect of increasing or decreasing the Surrender Value of the withdrawal depending on the market interest rate changes. The IRS may impose a penalty for withdrawals prior to age 59 ½. Withdrawals may also be subject to ordinary income tax.",
    "Contracts purchased in an IRA or other tax-qualified plan provide no additional tax-deferral benefit, since they are already afforded tax-deferred status. All annuity features, risks, limitations, and costs should be considered prior to purchasing an annuity within a tax-qualified retirement plan. For non-qualified annuities, tax deferral is not available to corporations and certain other entities.",
    "Issue age for all deferred annuities is the age of the last birthday of the Owner. If joint owners, age of oldest determines commission payout.",
    "Rates, renewal caps, and declared interest rates, will always follow contract provisions relative to minimums and maximums stated. Oceanview determines, at its discretion, the rates, renewal caps and, declared interest rates above the contractual minimums that are guaranteed.",
    "Interest credited to a FIA is not the same as direct investment performance in any index or the stock market. Interest credits are determined in accordance with the contract provisions and may be limited by caps, participation rates, spreads, or other limitations. Past index performance does not predict future results.",
    "While care was taken in compiling this information, the Company reserves the right to correct any typographical errors that may exist.",
  ],

  cta: {
    heading: "Ready to explore the CapLock FIA?",
    sub: "Talk to a financial professional or contact our team to lock in a cap rate strategy for your retirement goals.",
    buttonLabel: "Get Started",
  },
}

export default function CapLockFIAPage() {
  return <div className="pdt-caplock"><ProductDetailPage product={PRODUCT} /></div>
}
