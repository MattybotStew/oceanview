import ArticleTemplatePage from "./ArticleTemplatePage.jsx"

const POST = {
  "hash": "retirement-risk",
  "series": "Retirement Risk Series",
  "icon": "Percent",
  "title": "Inflation Risk",
  "intro": "Rising prices gradually erode purchasing power over a retirement that may last thirty years or more. Fixed indexed annuities offer growth potential tied to market indexes, which may outpace inflation over the long term.",
  "s1": {
    "eyebrow": "What Is Inflation Risk?",
    "heading": {
      "before": "When the cost of living rises",
      "accent": "faster than savings.",
      "after": ""
    },
    "body": [
      "Inflation risk is the silent erosion of purchasing power over time. Even modest inflation — at 2.5% annually — cuts the real value of a fixed income stream in half over roughly twenty-eight years. For a retiree who lives to ninety, that means their income buys half of what it did at sixty-five, just when healthcare and long-term care costs are rising fastest.",
      "The problem compounds: expenses that retirees cannot control — healthcare, housing, insurance — have historically inflated faster than the overall consumer price index. A retirement income strategy that does not account for inflation embeds a declining standard of living by default."
    ],
    "factsTitle": "Key Inflation Risk Facts",
    "facts": [
      "At 3% inflation, purchasing power drops by more than half over a 25-year retirement",
      "Healthcare costs have risen at roughly double the rate of general inflation for decades",
      "Traditional fixed-income vehicles — CDs, money markets, bonds — lock in returns that inflation can overtake",
      "Index-linked growth provides potential to outpace rising costs without taking on equity risk"
    ]
  },
  "s2": {
    "eyebrow": "Why It Matters",
    "heading": {
      "before": "Inflation doesn't pause",
      "accent": "when you retire.",
      "after": ""
    },
    "intro": "A thirty-year retirement can see the dollar lose more than half its purchasing power. Here is what that means for retirement income planning.",
    "cards": [
      {
        "title": "Fixed Income Erosion",
        "body": "A retiree who locks in a 4% yield on a bond portfolio today may feel secure — but if inflation runs at 3%, the real return is only 1%. Factor in taxes and the true purchasing power may be negative. Over decades, this gap between nominal and real returns silently depletes retirement capital.",
        "items": [
          "Nominal returns can mask negative real purchasing power",
          "A 4% yield minus 3% inflation minus taxes = effectively negative",
          "The gap widens every year — and retirement may last thirty years"
        ]
      },
      {
        "title": "Rising Expenses in Retirement",
        "body": "Not all expenses inflate equally. Healthcare, long-term care, and housing costs have historically risen faster than the headline CPI. A retiree whose income is entirely fixed faces a growing gap between what they receive and what they need to spend — a gap that widens with every passing year.",
        "items": [
          "Healthcare inflation outpaces general inflation by a wide margin",
          "Long-term care costs have doubled roughly every 15 years",
          "Fixed income streams need a growth component to keep pace"
        ]
      }
    ]
  },
  "s3": {
    "eyebrow": "The Oceanview Solution",
    "heading": {
      "before": "Growth potential that",
      "accent": "keeps pace with rising costs.",
      "after": ""
    },
    "body": "Oceanview Fixed Indexed Annuities link growth to market indexes like the S&P 500 — providing upside potential that traditional fixed-income vehicles cannot offer. With index-linked crediting strategies that include caps, participation rates, or spreads, the account captures a portion of market gains while maintaining a guaranteed zero floor.",
    "items": [
      "Index-linked crediting with caps, participation rates, or spreads tied to S&P 500, Nasdaq-100, and Russell 2000",
      "Growth potential beyond traditional CDs and savings accounts — designed to outpace inflation over time",
      "Tax-deferred compounding amplifies real returns — no annual tax drag on growth",
      "A.M. Best A (Excellent) rating — financial strength you can rely on for the long term"
    ],
    "pillA": "Explore Harbourview FIA",
    "pillAHash": "harbourview-fia",
    "pillB": "View All Products",
    "pillBHash": "products",
    "img": [
      "assets/local/rrs-inflation-risk/hero-walk.png",
      "Retirees planning for the future"
    ]
  },
  "cta": {
    "eyebrow": "Put It Into Practice",
    "title": "Build growth potential",
    "titleAccent": "into every retirement plan.",
    "body": "Oceanview FIAs offer index-linked crediting strategies that provide upside potential — so your clients' purchasing power can grow alongside the markets, with zero-floor protection on the downside."
  },
  "backLabel": "Back to Retirement Risk Series"
}

export default function RRSInflationRiskPage() {
  return <ArticleTemplatePage post={POST} />
}
