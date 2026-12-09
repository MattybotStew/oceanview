import ArticleTemplatePage from "./ArticleTemplatePage.jsx"

const POST = {
  "hash": "retirement-risk",
  "series": "Retirement Risk Series",
  "icon": "ShieldCheck",
  "title": "Interest Rate Risk",
  "intro": "Interest rate changes can erode the value of bond holdings and reduce income from savings vehicles. MYGAs lock in competitive rates for the full contract term — eliminating reinvestment risk entirely.",
  "s1": {
    "eyebrow": "What Is Interest Rate Risk?",
    "heading": {
      "before": "When rates move",
      "accent": "against your savings.",
      "after": ""
    },
    "body": [
      "Interest rate risk works in two directions — and both can hurt retirees. When rates rise, the market value of existing bond holdings falls. When rates fall, income from maturing CDs and bonds declines as those assets are reinvested at lower yields. Either way, the retiree who depends on fixed-income vehicles for safety can find that safety comes at a hidden cost.",
      "This is reinvestment risk: the possibility that when a CD or bond matures, the prevailing rates are lower than what the investor was earning before. A retiree laddering 1-year CDs at 5% today may face 2% rates at renewal — cutting their income by more than half with no change in their spending needs."
    ],
    "factsTitle": "Key Interest Rate Risk Facts",
    "facts": [
      "When rates fall, maturing CDs and bonds must be reinvested at lower yields — cutting income",
      "When rates rise, the market value of existing bond holdings declines — eroding principal",
      "Short-term CDs expose savers to reinvestment risk every 6–12 months",
      "MYGAs lock in a guaranteed rate for the full contract term — no reinvestment surprises"
    ]
  },
  "s2": {
    "eyebrow": "Why It Matters",
    "heading": {
      "before": "Rate volatility punishes",
      "accent": "short-term thinking.",
      "after": ""
    },
    "intro": "Retirees who rely on CDs and money markets to protect principal often trade one risk for another. Here is how interest rate changes impact retirement income — and why a multi-year guarantee changes the math.",
    "cards": [
      {
        "title": "The Reinvestment Trap",
        "body": "A retiree who builds a CD ladder for safety may feel protected — but every renewal date is a gamble on where rates will be. A 5% CD that renews at 2.5% cuts the retiree's income in half overnight. Over a multi-year retirement, the cumulative effect of repeated reinvestment at lower rates can dramatically reduce total retirement income.",
        "items": [
          "Every CD renewal resets income at whatever rate the market offers",
          "A drop from 5% to 2.5% means half the income with no change in expenses",
          "Repeated reinvestment at declining rates compounds the loss over time"
        ]
      },
      {
        "title": "Bond Price Sensitivity",
        "body": "Bond prices move inversely to interest rates — and longer-duration bonds are more sensitive. A retiree holding a bond fund for income may see the fund's value decline by 5–10% or more when rates rise, creating a paper loss that becomes a real loss if the position must be sold to fund living expenses.",
        "items": [
          "Bond prices fall when rates rise — paper losses become real if sold",
          "Longer-duration bonds are the most rate-sensitive",
          "MYGAs carry no market-value risk during the guarantee period"
        ]
      }
    ]
  },
  "s3": {
    "eyebrow": "The Oceanview Solution",
    "heading": {
      "before": "Lock in today's rates",
      "accent": "for the full term.",
      "after": ""
    },
    "body": "Oceanview Multi-Year Guaranteed Annuities eliminate interest rate risk by locking in a competitive guaranteed rate for the entire contract period — typically three to ten years. Unlike CDs that force reinvestment decisions every few months, MYGAs provide rate certainty through the full guarantee period, with no reinvestment risk and no market-value fluctuation.",
    "items": [
      "Guaranteed rates locked for the full contract period — 3, 5, 7, or 10 years",
      "MYGA rates consistently competitive vs. comparable CDs — often higher",
      "No reinvestment risk during the guarantee period — income certainty",
      "A.M. Best A (Excellent) rating — the strength behind every rate guarantee"
    ],
    "pillA": "Explore Harbourview MYGA",
    "pillAHash": "harbourview-myga",
    "pillB": "View Sky Harbourview MYGA",
    "pillBHash": "sky-harbourview-myga",
    "img": [
      "assets/local/rrs-interest-rate-risk/hero-lighthouse.png",
      "Lighthouse representing stability"
    ]
  },
  "cta": {
    "eyebrow": "Put It Into Practice",
    "title": "Lock in competitive rates",
    "titleAccent": "with a MYGA.",
    "body": "Oceanview MYGAs offer guaranteed rates for 3 to 10 years — eliminating reinvestment risk and providing the rate certainty that CDs and money markets cannot match."
  },
  "backLabel": "Back to Retirement Risk Series"
}

export default function RRSInterestRateRiskPage() {
  return <ArticleTemplatePage post={POST} />
}
