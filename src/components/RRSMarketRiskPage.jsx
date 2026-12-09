import RiskSeriesArticlePage from "./RiskSeriesArticlePage.jsx"

const POST = {
  "hash": "retirement-risk",
  "series": "Retirement Risk Series",
  "icon": "TrendingDown",
  "title": "Market Risk",
  "intro": "A significant portfolio loss early in retirement can permanently impair income. Principal protection shields clients from this outcome — and Oceanview FIAs are built for exactly this moment.",
  "s1": {
    "eyebrow": "What Is Market Risk?",
    "heading": {
      "before": "When market downturns threaten",
      "accent": "retirement security.",
      "after": ""
    },
    "body": [
      "Market risk — also called sequence-of-returns risk — is the danger that a portfolio loss occurs at the worst possible moment: right before or early in retirement. When withdrawals begin while account values are depressed, the portfolio may never recover. Even if the market eventually rebounds, the damage from selling assets at a low to fund living expenses can be permanent.",
      "The math is unforgiving. A 20% loss in year one of retirement requires a 25% gain just to break even — and during that recovery time, the retiree is still withdrawing. This is the sequence-of-returns trap: losses early in the drawdown phase compound in the wrong direction."
    ],
    "factsTitle": "Key Market Risk Facts",
    "facts": [
      "A 20% decline takes a 25% recovery just to break even — while withdrawals continue",
      "The first five years of retirement are the most vulnerable to sequence risk",
      "Traditional diversification does not eliminate sequence-of-returns risk — it only reduces volatility",
      "Principal protection eliminates the sequence problem entirely: the account never declines due to market loss"
    ]
  },
  "s2": {
    "eyebrow": "Why It Matters",
    "heading": {
      "before": "The retirement window",
      "accent": "has no do-overs.",
      "after": ""
    },
    "intro": "Unlike accumulation years — where a market dip is an opportunity to buy low — retirement years turn every dip into a liability. Here is what sequence-of-returns risk looks like in practice.",
    "cards": [
      {
        "title": "Portfolio Loss During Withdrawals",
        "body": "When a retiree withdraws from a declining portfolio, they lock in losses that compound in reverse. A portfolio that drops 30% early in retirement may deplete years sooner than one that merely averages the same return over time — even if the long-term average return is identical. The sequence matters more than the average.",
        "items": [
          "Withdrawals during a downturn amplify portfolio depletion",
          "Recovery requires larger future gains to offset sold-down assets",
          "Ten extra years of life expectancy magnifies the damage"
        ]
      },
      {
        "title": "Emotional Decision-Making",
        "body": "Market downturns trigger fear — and fear drives poor decisions. Retirees who panic-sell during a correction lock in permanent losses, then often stay in cash too long and miss the recovery. The behavioral cost of market risk can exceed the mathematical cost by a wide margin.",
        "items": [
          "Fear-driven selling during downturns locks in real losses",
          "Cash-heavy portfolios after a scare underperform inflation",
          "A protected portion of the portfolio removes the fear trigger"
        ]
      }
    ]
  },
  "s3": {
    "eyebrow": "The Oceanview Solution",
    "heading": {
      "before": "Zero-floor protection",
      "accent": "changes the equation.",
      "after": ""
    },
    "body": "Oceanview Fixed Indexed Annuities eliminate sequence-of-returns risk by design. The account value is linked to market index performance — with upside participation through caps, participation rates, or spreads — but carries a guaranteed zero floor. When the index declines, the account does not. When the index rises, the account captures a portion of the gain.",
    "items": [
      "Zero-floor protection: account value cannot decrease due to index loss",
      "Upside participation via index-linked crediting strategies — S&P 500, Nasdaq-100, Russell 2000",
      "Peace of mind through volatile markets — no need to watch daily swings",
      "A.M. Best A (Excellent) rated carrier with strong capitalization"
    ],
    "pillA": "Explore Harbourview FIA",
    "pillAHash": "harbourview-fia",
    "pillB": "View All Products",
    "pillBHash": "products",
    "img": [
      "assets/hero-beach-couple.jpg",
      "Couple enjoying retirement"
    ]
  },
  "cta": {
    "eyebrow": "Put It Into Practice",
    "title": "Protect retirement savings",
    "titleAccent": "from market risk.",
    "body": "The Harbourview FIA provides index-linked growth potential with a guaranteed zero floor — so your clients participate in market upside without ever losing principal to a downturn."
  },
  "backLabel": "Back to Retirement Risk Series"
}

export default function RRSMarketRiskPage() {
  return <RiskSeriesArticlePage post={POST} />
}
