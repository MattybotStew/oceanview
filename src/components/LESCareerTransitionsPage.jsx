import ArticleTemplatePage from "./ArticleTemplatePage.jsx"

const POST = {
  "hash": "life-events",
  "series": "Life Events Series",
  "icon": "Briefcase",
  "title": "Career Transitions",
  "intro": "Job changes, retirement, and 401(k) rollovers represent some of the largest single-event asset movements in a client's financial life. A direct rollover to an IRA-held annuity can provide continued tax-deferred treatment while offering principal protection and potential growth opportunities.",
  "s1": {
    "eyebrow": "Job Changes, Retirement, and 401(k) Rollovers",
    "heading": {
      "before": "When a career move triggers",
      "accent": "a pivotal financial decision.",
      "after": ""
    },
    "body": [
      "A job change or retirement is more than a career event — it is a financial event that often involves moving a lifetime of accumulated retirement savings. The 401(k) rollover is one of the largest single-asset decisions a client will ever make, and the destination for those funds will shape their retirement for decades.",
      "When a client leaves an employer, they typically have several options: leave the funds in the old plan, roll them into a new employer's plan, take a taxable distribution, or roll them into an IRA. For clients seeking guaranteed accumulation and principal protection, an IRA-held annuity provides a destination that can offer competitive guaranteed interest rates and help reduce exposure to market volatility."
    ],
    "factsTitle": "Key Rollover Considerations",
    "facts": [
      "Direct IRA rollover — no tax consequences if handled correctly",
      "Competitive guaranteed rates vs. employer plan money market or stable value options",
      "Guaranteed accumulation while the client evaluates their next steps",
      "Eliminates reinvestment risk — rate is locked for the full contract term"
    ]
  },
  "s2": {
    "eyebrow": "Why Rollovers Deserve Extra Care",
    "heading": {
      "before": "The destination of your rollover",
      "accent": "shapes the next 20 years.",
      "after": ""
    },
    "intro": "A 401(k) rollover is not just a transfer — it is a decision about what role those assets will play in retirement. Here is why the available options deserve careful consideration.",
    "cards": [
      {
        "title": "The Default Problem",
        "body": "Many departing employees leave their 401(k) in the old employer's plan by default — not because it is the best option, but because it is the easiest. Old plans often have limited investment choices, higher fees than IRA alternatives, and may lack guaranteed-rate options. The inertia of doing nothing can cost tens of thousands in lost growth over a multi-decade retirement.",
        "items": [
          "Old employer plans may have limited investment options and higher fees",
          "Leaving funds in a former employer's plan means less control over the assets",
          "IRA-held annuities offer guaranteed rates that most 401(k) plans do not"
        ]
      },
      {
        "title": "Continuity Without Reinvestment Risk",
        "body": "A direct rollover to an IRA-held MYGA provides something no employer plan money market or stable value fund can match: a guaranteed competitive rate locked for the full contract term. The client knows exactly what their accumulation will be at maturity, with no reinvestment decisions to make and no rate uncertainty during the guarantee period.",
        "items": [
          "Guaranteed rate locked for 3–10 years — no reinvestment surprises",
          "Principal protected from market loss — zero-floor security",
          "Tax-deferred growth continues within the IRA wrapper"
        ]
      }
    ]
  },
  "s3": {
    "eyebrow": "The Oceanview Solution",
    "heading": {
      "before": "Roll over with confidence —",
      "accent": "not with uncertainty.",
      "after": ""
    },
    "body": "Oceanview MYGAs and FIAs are available as IRA-held annuities, offering an option for clients seeking principal protection, contractual guarantees, and long-term retirement accumulation. The Horizon MYGA offers competitive guaranteed rates for clients who want predictable accumulation with no market risk. The Harbourview FIA provides index-linked growth potential with the same zero-floor protection — for clients who want to stay connected to market upside while protecting their rollover from losses.",
    "items": [
      "Horizon MYGA: competitive guaranteed rates, principal protected, IRA-eligible",
      "Harbourview FIA: zero-floor protection with index-linked growth, IRA-eligible",
      "Both backed by A.M. Best A (Excellent) rating — financial strength that matters",
      "Direct rollover process — no tax consequences when handled correctly"
    ],
    "pillA": "Explore Horizon MYGA",
    "pillAHash": "horizon-myga",
    "pillB": "View Harbourview FIA",
    "pillBHash": "harbourview-fia",
    "img": [
      "assets/couple-walking.png",
      "Couple planning career transition and retirement"
    ]
  },
  "cta": {
    "eyebrow": "Put It Into Practice",
    "title": "Make every rollover",
    "titleAccent": "a confident decision.",
    "body": "Oceanview annuity products are IRA-eligible — providing a guaranteed-rate destination for 401(k) rollovers with principal protection and competitive returns backed by an A (Excellent) A.M. Best rating."
  },
  "backLabel": "Back to Life Events Series"
}

export default function LESCareerTransitionsPage() {
  return <ArticleTemplatePage post={POST} />
}
