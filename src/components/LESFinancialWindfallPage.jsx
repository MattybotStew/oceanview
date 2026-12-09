import ArticleTemplatePage from "./ArticleTemplatePage.jsx"

const POST = {
  "hash": "life-events",
  "series": "Life Events Series",
  "icon": "Gift",
  "title": "Financial Windfall",
  "intro": "Inheritance, sale proceeds, or settlement funds — sudden wealth requires thoughtful management. A MYGA offers a guaranteed interest rate for a selected period, while an FIA provides index-linked growth potential and protection against losses caused by negative index performance for clients with longer-term financial objectives.",
  "s1": {
    "eyebrow": "Inheritance, Sale Proceeds, or Settlement Funds",
    "heading": {
      "before": "Sudden wealth needs",
      "accent": "time to plan.",
      "after": ""
    },
    "body": [
      "A financial windfall — whether from an inheritance, the sale of a business or property, or a legal settlement — is a moment of both opportunity and risk. The funds arrive all at once, often large enough to meaningfully change a retirement plan, but the recipient may not have an immediate strategy for deploying them. The pressure to act quickly can lead to decisions that are hard to undo.",
      "The first step with a windfall is to consider how the funds will be used. For money intended for long-term savings, a MYGA can provide principal protection and a competitive guaranteed interest rate, allowing clients to plan for the future with greater certainty."
    ],
    "factsTitle": "Windfall Management Principles",
    "facts": [
      "Immediate principal protection — no market risk from day one",
      "Tax-deferred growth preserves the full windfall value for the planning period",
      "Flexible term lengths (3–10 years) match the client's planning horizon",
      "Avoid the pressure to invest all at once — a MYGA buys time for thoughtful decisions"
    ]
  },
  "s2": {
    "eyebrow": "Why Windfalls Require a Strategy",
    "heading": {
      "before": "The biggest risk with sudden wealth",
      "accent": "is rushing.",
      "after": ""
    },
    "intro": "Receiving a large sum triggers competing impulses — the desire to put it to work immediately, balanced against the fear of making a mistake. Here is why a protected vehicle is often the right first step.",
    "cards": [
      {
        "title": "The Urgency Trap",
        "body": "When a large sum arrives, there is a natural instinct to deploy it immediately — to avoid the feeling that the money is sitting idle. But the fastest decision is rarely the best one. A MYGA removes this pressure by providing a competitive guaranteed rate from day one, so the money is not idle — it is earning a known return in a protected vehicle while the client develops their long-term strategy.",
        "items": [
          "A MYGA earns a guaranteed competitive rate from the moment funds are deposited",
          "The return is known in advance — no market uncertainty during the planning period",
          "A defined term (3, 5, 7, or 10 years) creates a natural planning window"
        ]
      },
      {
        "title": "Tax-Efficient Deployment",
        "body": "A windfall may carry tax implications — capital gains on a property sale, income taxes on a settlement. Tax-deferred growth inside an annuity preserves the full value of the windfall without annual tax drag. The client can plan distributions strategically, potentially in lower-tax retirement years, rather than paying taxes on gains every year.",
        "items": [
          "Tax-deferred compounding means no annual 1099 drag on growth",
          "Distributions can be planned for lower-tax retirement years",
          "The full windfall works for the client — not for the IRS every April"
        ]
      }
    ]
  },
  "s3": {
    "eyebrow": "The Oceanview Solution",
    "heading": {
      "before": "Protect today.",
      "accent": "Plan for tomorrow.",
      "after": ""
    },
    "body": "Oceanview MYGAs are an ideal landing place for a financial windfall. The Harbourview MYGA and Sky Harbourview MYGA both offer competitive guaranteed rates with immediate principal protection — so the windfall is safe from market risk and earning a known return from day one. For clients who also want growth potential alongside protection, the Harbourview FIA offers index-linked crediting with the same zero-floor guarantee.",
    "items": [
      "Harbourview MYGA: guaranteed rates for 3–10 years, principal protected from day one",
      "Sky Harbourview MYGA: competitive rates with flexible term options",
      "Harbourview FIA: zero-floor protection with index-linked growth potential",
      "All backed by A.M. Best A (Excellent) rating — the strength to stand behind every guarantee"
    ],
    "pillA": "Explore Harbourview MYGA",
    "pillAHash": "harbourview-myga",
    "pillB": "View Sky Harbourview MYGA",
    "pillBHash": "sky-harbourview-myga",
    "img": [
      "assets/family.png",
      "Family receiving financial windfall"
    ]
  },
  "cta": {
    "eyebrow": "Put It Into Practice",
    "title": "Give windfalls a safe place",
    "titleAccent": "to earn while planning.",
    "body": "Oceanview MYGAs lock in today's competitive rates with immediate principal protection — so your clients' sudden wealth is safe, earning, and ready when they are."
  },
  "backLabel": "Back to Life Events Series"
}

export default function LESFinancialWindfallPage() {
  return <ArticleTemplatePage post={POST} />
}
