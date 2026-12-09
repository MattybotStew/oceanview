import ArticleTemplatePage from "./ArticleTemplatePage.jsx"

const POST = {
  "hash": "retirement-risk",
  "series": "Retirement Risk Series",
  "icon": "DollarSign",
  "title": "Longevity Risk",
  "intro": "Americans are living longer than ever — and outliving retirement savings is now one of the most common threats to financial security. A guaranteed income stream removes this uncertainty.",
  "s1": {
    "eyebrow": "What Is Longevity Risk?",
    "heading": {
      "before": "The danger of outliving",
      "accent": "your savings.",
      "after": ""
    },
    "body": [
      "Longevity risk is the possibility that you live longer than your retirement assets last. It sounds like a good problem to have — and in many ways it is — but the financial consequences of running out of money at eighty-five or ninety are severe. A retirement plan that works for twenty years may fail at thirty. The only way to eliminate this uncertainty is with guaranteed lifetime income.",
      "The statistics bear this out. A sixty-five-year-old couple today has a significant probability that at least one spouse will live past ninety. For a retirement that spans three decades or more, the amount of capital required to sustain withdrawals indefinitely — without a guaranteed income component — is dramatically higher than most retirees assume."
    ],
    "factsTitle": "Key Longevity Risk Facts",
    "facts": [
      "A 65-year-old couple has a high probability that one spouse reaches age 90 or beyond",
      "Life expectancy has increased by roughly 10 years over the past half-century",
      "A retirement plan funded for 20 years may fail if it needs to last 30 — the math changes dramatically",
      "Guaranteed lifetime income removes longevity uncertainty entirely, regardless of how long you live"
    ]
  },
  "s2": {
    "eyebrow": "Why It Matters",
    "heading": {
      "before": "Living longer is a gift —",
      "accent": "running out isn't.",
      "after": ""
    },
    "intro": "Longevity risk is unique among retirement threats: it's the one risk most people hope for. But wishful thinking does not fund a thirty-year retirement. Here is how the math works.",
    "cards": [
      {
        "title": "The Capital Requirement Problem",
        "body": "Without a guaranteed income source, funding a thirty-year retirement requires a significantly larger nest egg than funding a twenty-year retirement. A retiree who withdraws systematically from a portfolio must plan for the longest possible lifespan — which means underspending for decades or risking depletion at the worst moment.",
        "items": [
          "A 30-year retirement requires dramatically more capital than a 20-year plan",
          "Conservative withdrawal rates leave most retirees spending below what they could afford",
          "The uncertainty itself forces underspending — even if you never run out"
        ]
      },
      {
        "title": "The Income Certainty Solution",
        "body": "Guaranteed lifetime income changes the equation. Instead of planning for an unknown endpoint and hoping the money lasts, the retiree converts a portion of assets into a stream that continues for life — however long that is. The remaining portfolio can then be invested more efficiently, because the longevity tail is covered.",
        "items": [
          "Lifetime income removes the endpoint uncertainty entirely",
          "The remaining portfolio can be invested without longevity constraints",
          "Monthly income continues regardless of how long retirement lasts"
        ]
      }
    ]
  },
  "s3": {
    "eyebrow": "The Oceanview Solution",
    "heading": {
      "before": "Income you cannot outlive —",
      "accent": "by design.",
      "after": ""
    },
    "body": "Oceanview annuities offer guaranteed lifetime income options that remove longevity risk from the retirement equation. Whether through a Fixed Indexed Annuity with an income rider or a Multi-Year Guaranteed Annuity with a predictable accumulation period, the goal is the same: income that continues for as long as the client lives.",
    "items": [
      "Guaranteed lifetime income options available on multiple Oceanview products",
      "Predictable cash flow regardless of how long you live — no market dependency",
      "Principal never lost to market fluctuations — the zero floor protects the base",
      "A.M. Best A (Excellent) rating — financial strength that stands behind every income promise"
    ],
    "pillA": "Explore Harbourview FIA",
    "pillAHash": "harbourview-fia",
    "pillB": "View MYGA Options",
    "pillBHash": "harbourview-myga",
    "img": [
      "assets/local/rrs-longevity-risk/hero-family-beach.webp",
      "Family enjoying retirement together"
    ]
  },
  "cta": {
    "eyebrow": "Put It Into Practice",
    "title": "Build income that lasts",
    "titleAccent": "for a lifetime.",
    "body": "Oceanview FIAs and MYGAs offer guaranteed lifetime income options — so your clients never outlive their savings, no matter how long retirement lasts."
  },
  "backLabel": "Back to Retirement Risk Series"
}

export default function RRSLongevityRiskPage() {
  return <ArticleTemplatePage post={POST} />
}
