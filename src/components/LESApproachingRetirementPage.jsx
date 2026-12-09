import RiskSeriesArticlePage from "./RiskSeriesArticlePage.jsx"

const POST = {
  "hash": "life-events",
  "series": "Life Events Series",
  "icon": "Clock",
  "title": "Approaching Retirement",
  "intro": "The five-to-ten-year window before retirement is when priorities shift — from pure accumulation to balancing growth with protection. This is the ideal time to position assets for the income they will need to produce.",
  "s1": {
    "eyebrow": "5–10 Years Before the Finish Line",
    "heading": {
      "before": "The window when decisions",
      "accent": "carry the most weight.",
      "after": ""
    },
    "body": [
      "The pre-retirement window — roughly ages fifty-five to sixty-five — is when financial decisions have their greatest long-term impact. During accumulation, a market loss is uncomfortable but temporary; there are working years left to recover. But once the retirement date is in sight, every dollar of loss is a dollar of future income that cannot be replaced by working longer.",
      "This is the moment to shift a portion of assets from pure growth to protected vehicles that will perform through retirement — not just to it. The goal is not to abandon growth entirely, but to build a floor beneath the portfolio so that sequence-of-returns risk cannot derail the plan in the critical early retirement years."
    ],
    "factsTitle": "Key Decisions in This Window",
    "facts": [
      "Lock in competitive MYGA rates now — before you retire and before rates potentially decline",
      "Shift a portion of equity exposure to principal-protected FIA to reduce sequence risk",
      "Begin structuring guaranteed income streams that will support essential expenses",
      "Use tax-deferred growth to compound without annual drag during the final working years"
    ]
  },
  "s2": {
    "eyebrow": "Why This Moment Matters",
    "heading": {
      "before": "The transition from accumulation",
      "accent": "to protection.",
      "after": ""
    },
    "intro": "The five years before and after retirement are the most financially consequential of a lifetime. Here is what changes — and why protection becomes more important than pure return.",
    "cards": [
      {
        "title": "The Sequence Risk Window Opens",
        "body": "In the five years before retirement, a significant portfolio decline has the same mathematical effect as a decline in the first year of retirement — it reduces the base from which future withdrawals will be taken. Protecting gains made during the accumulation years becomes as important as earning new ones.",
        "items": [
          "A 20% loss at age 60 reduces the retirement income base permanently",
          "Recovery time is shrinking — working years left are limited",
          "Principal protection preserves what decades of saving have built"
        ]
      },
      {
        "title": "Income Planning Begins in Earnest",
        "body": "The pre-retirement years are the ideal time to begin structuring guaranteed income — not after retirement has already started. A MYGA purchased at sixty with a seven-year guarantee matures at sixty-seven, right when income needs become real. An FIA with an income rider purchased at fifty-eight has nearly a decade to accumulate before income begins.",
        "items": [
          "MYGA terms can be timed to mature at the retirement date",
          "FIA income riders benefit from years of accumulation before activation",
          "Early positioning means more options and less pressure at retirement"
        ]
      }
    ]
  },
  "s3": {
    "eyebrow": "The Oceanview Solution",
    "heading": {
      "before": "Position assets to perform",
      "accent": "through retirement.",
      "after": ""
    },
    "body": "Oceanview MYGAs and FIAs are purpose-built for the pre-retirement transition. A MYGA locks in today's competitive rates for the full contract term — providing a predictable accumulation base. An FIA provides principal-protected market-linked growth — so assets can still participate in upside while being shielded from downside, right when protection matters most.",
    "items": [
      "Harbourview MYGA: guaranteed rates for 3–10 years, competitive vs. CDs",
      "Harbourview FIA: zero-floor principal protection with index-linked growth",
      "Both products carry A.M. Best A (Excellent) rating for financial strength",
      "Tax-deferred growth preserves more of every gain for retirement income"
    ],
    "pillA": "Explore Products",
    "pillAHash": "products",
    "pillB": "Talk to a Professional",
    "pillBHash": "contact",
    "img": [
      "assets/couple-walking.png",
      "Couple approaching retirement"
    ]
  },
  "cta": {
    "eyebrow": "Put It Into Practice",
    "title": "The pre-retirement window",
    "titleAccent": "won't wait.",
    "body": "Oceanview MYGAs and FIAs help your clients lock in today's rates, protect their gains, and build the guaranteed income foundation that retirement depends on."
  },
  "backLabel": "Back to Life Events Series"
}

export default function LESApproachingRetirementPage() {
  return <RiskSeriesArticlePage post={POST} />
}
