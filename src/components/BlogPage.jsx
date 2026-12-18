import { useState } from 'react'
import CTABanner from './CTABanner.jsx'

// ── Consumer Blog Data (matched to local /blog/) ─────────────────────────────

const CONSUMER_FEATURED = {
  category: "Company News",
  title: "Oceanview Receives A (Excellent) Rating from A.M. Best for the Third Consecutive Year",
  excerpt: "A.M. Best has affirmed Oceanview Life and Annuity Company's Financial Strength Rating of A (Excellent), citing our balance-sheet strength, consistent operating performance, and disciplined enterprise risk management.",
  img: "assets/lighthouse.jpg",
  href: "#blog-annuity-timing",
};

const CONSUMER_POSTS = [
  {
    category: "",
    date: "October 22, 2026",
    title: "Annuity Pros and Cons: Benefits, Tradeoffs and Questions to Ask",
    excerpt: "Annuities can provide contractual guarantees, tax-deferred accumulation and retirement-income options, depending on the type of contract. In exchange, they may require a long-term commitment and can include surrender charges, limited liquidity, taxes, product-specific fees or adjustments, and limits on growth. The important point is that not all annuities have the same advantages […]",
    href: "#blog-annuity-timing",
  },
  {
    category: "",
    date: "September 9, 2026",
    title: "5 Questions to Consider as You Plan for Retirement",
    excerpt: "",
    href: "#blog-retirement-protection-client",
  },
  {
    category: "",
    date: "August 26, 2026",
    title: "When Should You Start Thinking About Guaranteed Income?",
    excerpt: "Many people associate guaranteed income with the moment they retire — or even later. But in reality, thinking about guaranteed income earlier may help you make more informed decisions as you develop your retirement plan. This doesn’t mean you need to commit to anything right away. It simply means understanding when guaranteed income may […]",
    href: "#blog-annuity-timing",
  },
  {
    category: "General - FAQ",
    date: "August 13, 2026",
    title: "How Long Might Your Retirement Income and Savings Need to Last—and Why It Matters",
    excerpt: "When people think about retirement planning, they often focus on when they want to retire. But there’s another question that may be just as important: How long might your retirement income and savings need to last? For many Americans, retirement can span 20, 25, or even 30 years. Understanding this timeline can […]",
    href: "#blog-annuity-timing",
  },
  {
    category: "FIA",
    date: "August 4, 2026",
    title: "A Balanced Approach",
    excerpt: "Why MSCI World Could be Considered as Part of a Broader Strategy Building a retirement strategy often comes down to one key question: how do you balance growth potential with simplicity? The MSCI World Index crediting strategy was added to the Harbourview FIA lineup with that balance in mind. Not all markets […]",
    href: "#msci-world",
  },
  {
    category: "FIA",
    date: "July 28, 2026",
    title: "Looking Beyond U.S. Markets",
    excerpt: "The Case for Global Diversification When it comes to retirement planning, many portfolios naturally lean toward U.S. markets. And for good reason—the U.S. has long been a major driver of global growth. But today’s economy is broader, more connected, and increasingly global. That’s where the MSCI World Index crediting strategy, available within […]",
    href: "#msci-world",
  },
  {
    category: "FIA",
    date: "July 27, 2026",
    title: "Simplifying Allocation",
    excerpt: "Introducing the Equal Weight Option When it comes to fixed indexed annuities, one of the most common questions is also one of the most important: How should I allocate across crediting strategies? With multiple index options available—each offering a different type of market exposure—making that decision can feel complex. That’s […]",
    href: "#sp500-strategy",
  },
  {
    category: "General - FAQ",
    date: "July 21, 2026",
    title: "What Does Retirement Income Really Mean?",
    excerpt: "Retirement isn’t just about how much money you’ve saved — it’s about turning those savings into income you may use for the rest of your life. Many people focus on a dollar amount they want to have in the bank, but income is really what makes retirement work — from paying the mortgage […]",
    href: "#blog-annuity-timing",
  },
  {
    category: "FIA",
    date: "July 15, 2026",
    title: "Expanding Opportunity",
    excerpt: "Introducing the MSCI World Index Crediting Strategy At Oceanview Life, we’re committed to providing retirement solutions that are both straightforward and thoughtfully designed. That means giving financial professionals and their clients access to a range of crediting strategies—each with a clear purpose. With the addition of the MSCI World Index crediting […]",
    href: "#msci-world",
  },
  {
    category: "MYGA",
    date: "June 30, 2026",
    title: "Who May Want to Consider a 5-Year CurrentRate® MYGA?",
    excerpt: "Not every retirement saver wants the same kind of fixed annuity. Some clients want one declared interest rate that stays the same for the full guarantee period. Others want principal protection and tax-deferred growth, but feel uncertain about committing to a single long-term declared rate in a changing interest rate […]",
    href: "#current-rate-fia",
  },
  {
    category: "MYGA",
    date: "June 25, 2026",
    title: "How CurrentRate® MYGA Works",
    excerpt: "First-Year Certainty, Annual Updates After That Choosing a fixed annuity often comes down to a balance between protection, predictability, and flexibility. Many clients like the idea of a multi-year guaranteed annuity, or MYGA, because it offers principal protection, tax-deferred growth, and clear contract terms. But in a changing interest rate […]",
    href: "#current-rate-fia",
  },
  {
    category: "MYGA",
    date: "June 15, 2026",
    title: "A 5-Year MYGA Designed for Today’s Rate Environment",
    excerpt: "When planning for retirement, many people are looking for the same core things: stability, clarity, and confidence that their money is protected. That’s why multi-year guaranteed annuities, or MYGAs, have long played an important role in retirement strategies. They are designed to offer principal protection, tax-deferred growth, and a clearly […]",
    href: "#current-rate-fia",
  },
  // Page 2 archive posts (shown on "Older Posts →" or category filter)
  {
    category: "Education",
    date: "May 28, 2026",
    title: "When Is the Best Time to Consider Buying an Annuity?",
    excerpt: "There's no single right age or moment that works for everyone. Here's how to think about timing in a way that's general and practical.",
    img: "assets/hero-beach-couple.jpg",
    href: "#blog-annuity-timing",
  },
  {
    category: "Company News",
    date: "May 28, 2026",
    title: "Oceanview Receives A (Excellent) Rating from A.M. Best for the Third Consecutive Year",
    excerpt: "A.M. Best has affirmed Oceanview Life and Annuity Company's Financial Strength Rating of A (Excellent), citing our balance-sheet strength and consistent operating performance.",
    img: "assets/lighthouse.jpg",
    href: "#blog-annuity-timing",
  },
  {
    category: "Education",
    date: "May 20, 2026",
    title: "Understanding Fixed Indexed Annuities: A Guide for Financial Professionals",
    excerpt: "A plain-language overview of how FIAs work, how interest is credited, and how to position them in a client's retirement portfolio.",
    img: "assets/family.png",
    href: "#blog-annuity-timing",
  },
  {
    category: "Market Commentary",
    date: "May 12, 2026",
    title: "Why Retirement Income Planning Has Never Been More Important",
    excerpt: "With interest rates stabilizing and longevity risk rising, fixed annuities are playing a larger role in advisor-built retirement portfolios.",
    img: "assets/four.jpg",
    href: "#blog-annuity-timing",
  },
  {
    category: "Education",
    date: "Apr 22, 2026",
    title: "The Role of Annuities in a Balanced Retirement Portfolio",
    excerpt: "Fixed annuities and FIAs aren't replacements for equities — they're complements. Here's how advisors are using them to reduce sequence-of-returns risk.",
    img: "assets/older-couple-1.png",
    href: "#blog-annuity-timing",
  },
  {
    category: "Market Commentary",
    date: "Mar 28, 2026",
    title: "Protecting Against Longevity Risk: An Advisor’s Perspective",
    excerpt: "Americans are living longer than actuarial tables predicted a decade ago. We spoke with three advisors about how they're adjusting retirement income plans.",
    img: "assets/hero-couple.jpg",
    href: "#blog-annuity-timing",
  },
];

const CONSUMER_CATEGORIES = [
  "All",
  "Alzheimers",
  "Company News",
  "Education",
  "FIA",
  "General - FAQ",
  "Life Events",
  "Market Commentary",
  "MYGA",
  "Product Updates",
  "Rates",
];

// ── Professional Blog Data (matched to local /professional-blog/) ────────────

const PRO_FEATURED = {
  date: "October 8, 2026",
  title: "CD Maturity",
  excerpt: "A CD Is Coming Due. Start the Conversation Before the CD Renewal Date. A CD maturity date creates something every financial professional needs: a natural reason to reconnect. The client’s money is already…",
  img: "assets/local/professional-blog/cd-maturity.webp",
  href: "#blog-retirement-protection-agent",
};

const PRO_POSTS = [
  {
    date: "Oct 8, 2026",
    title: "CD Maturity",
    excerpt: "A CD Is Coming Due. Start the Conversation Before the CD Renewal Date. A CD maturity date creates something every financial professional needs: a natural…",
    img: "assets/local/professional-blog/cd-maturity.webp",
    href: "#blog-retirement-protection-agent",
  },
  {
    date: "Sep 9, 2026",
    title: "Five Questions That Can Lead to a Better Retirement Conversation",
    excerpt: "The Retirement Protection Checkup is designed to help financial professionals facilitate broader retirement planning discussions—from accumulation alone to the income needs, risks and priorities…",
    img: "assets/local/professional-blog/five-questions.webp",
    href: "#blog-retirement-protection-agent",
  },
  {
    date: "Apr 22, 2026",
    title: "Managing Financial Windfalls:",
    excerpt: "How Advisors Can Guide Clients Through One of Life’s Most Emotional and Impactful Moments A Financial Professional Blog from Oceanview Life and Annuity Company…",
    img: "assets/local/professional-blog/financial-windfalls.webp",
    href: "#les-financial-windfall",
  },
  {
    date: "Apr 10, 2026",
    title: "Career Transitions:",
    excerpt: "How to Help Clients Protect Their Retirement Security During Life’s Work Changes A Financial Professional Blog from Oceanview Life and Annuity Company Career transitions—whether…",
    img: "assets/local/professional-blog/career-transitions.webp",
    href: "#les-career-transitions",
  },
  {
    date: "Mar 19, 2026",
    title: "Market Volatility: Helping Clients Stay Grounded and Confident During Uncertain Times",
    excerpt: "A Financial Professional Blog from Oceanview Life and Annuity Company Market volatility is one of the most universal—and emotionally charged—life events your clients will…",
    img: "assets/local/professional-blog/market-volatility.webp",
    href: "#les-market-volatility",
  },
  {
    date: "Mar 4, 2026",
    title: "Approaching Retirement: How to Support Clients in Their Most Influential Planning Window",
    excerpt: "A Financial Professional Blog from Oceanview Life and Annuity Company The 5–10 years before retirement represent one of the most pivotal financial planning windows…",
    img: "assets/local/professional-blog/approaching-retirement.webp",
    href: "#les-approaching-retirement",
  },
];

const CAT_COLORS = {
  "Company News":      { bg: "rgba(13,31,78,.70)",     color: "#fff" },
  "Product Updates":   { bg: "rgba(36,148,193,.10)",  color: "#1A7FAA" },
  "Education":         { bg: "rgba(42,124,79,.10)",   color: "#1E6B42" },
  "Market Commentary": { bg: "rgba(193,92,44,.10)",   color: "#A04A1A" },
  "Rates":             { bg: "rgba(112,186,191,.18)", color: "#1A8B8F" },
  "FIA":               { bg: "rgba(36,148,193,.10)",  color: "#1A7FAA" },
  "MYGA":              { bg: "rgba(112,186,191,.18)", color: "#1A8B8F" },
  "General - FAQ":     { bg: "rgba(13,31,78,.08)",    color: "#0D1F4E" },
};

// ── Components ────────────────────────────────────────────────────────────────

function CategoryPill({ label }) {
  if (!label) return null;
  const style = CAT_COLORS[label] || { bg: "rgba(13,31,78,.07)", color: "#4A5568" };
  return (
    <span style={{ background: style.bg, color: style.color, borderRadius: 200, padding: "3px 10px", fontFamily: "var(--ov-ff-sans)", fontWeight: 600, fontSize: 10, letterSpacing: "1.1px", textTransform: "uppercase", whiteSpace: "nowrap" }}>
      {label}
    </span>
  );
}

function PostCard({ category, date, title, excerpt, img, href }) {
  return (
    <a href={href} style={{ textDecoration: "none" }} className="ov-blog-card">
      <div style={{ background: "#fff", borderRadius: 16, overflow: "hidden", border: "1px solid rgba(13,31,78,.07)", boxShadow: "0 2px 12px rgba(13,31,78,.04)", display: "flex", flexDirection: "column", height: "100%", transition: "transform .18s ease, box-shadow .18s ease" }}>
        {img && (
          <div style={{ aspectRatio: "16/9", overflow: "hidden", flexShrink: 0 }}>
            <img src={img} alt={title} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform .4s ease" }} className="ov-blog-img" />
          </div>
        )}
        <div style={{ padding: "22px 24px 24px", display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <CategoryPill label={category} />
            <span style={{ fontFamily: "var(--ov-ff-sans)", fontSize: 12, color: "var(--ov-grey-500)" }}>{date}</span>
          </div>
          <h3 style={{ fontFamily: "var(--ov-ff-display)", fontWeight: 400, fontSize: 19, color: "#0D1F4E", margin: 0, letterSpacing: "-0.015em", lineHeight: 1.25 }}>
            {title}
          </h3>
          {excerpt && (
            <p style={{ fontFamily: "var(--ov-ff-sans)", fontSize: 14, lineHeight: 1.65, color: "#4A5568", margin: 0, flex: 1 }}>
              {excerpt}
            </p>
          )}
          <span style={{ fontFamily: "var(--ov-ff-sans)", fontWeight: 600, fontSize: 13, color: "#1A3070", display: "inline-flex", alignItems: "center", gap: 5, marginTop: "auto", paddingTop: 4 }}>
            Read more <span className="ov-blog-arrow" style={{ transition: "transform .18s ease" }}>→</span>
          </span>
        </div>
      </div>
    </a>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────

export default function BlogPage({ heading = "Blog", variant = "consumer" }) {
  const isPro = variant === "professional";
  const [activeCategory, setActiveCategory] = useState("All");
  const [pageIdx, setPageIdx] = useState(0);

  const featured = isPro ? PRO_FEATURED : CONSUMER_FEATURED;
  const pageSize = isPro ? 6 : 12;

  const filtered = isPro
    ? PRO_POSTS
    : (activeCategory === "All"
        ? CONSUMER_POSTS
        : CONSUMER_POSTS.filter(p => p.category === activeCategory));

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(pageIdx, totalPages - 1);
  const visible = filtered.slice(safePage * pageSize, (safePage + 1) * pageSize);

  return (
    <main>
      {!isPro && <h1 className="pm-sr-only">{heading}</h1>}

      {/* ── Featured post ─────────────────────────────────────────────────── */}
      <section style={{ background: "var(--ov-navy-1000)" }} className="ov-section">
        <div className="ov-container">
          <a href={featured.href} style={{ textDecoration: "none", display: "block" }} className="ov-blog-featured">
            <div style={{ display: "flex", gap: 64, alignItems: "center" }} className="ov-blog-feat-inner">
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 18 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  {featured.category && <CategoryPill label={featured.category} />}
                  {featured.date && <span style={{ fontFamily: "var(--ov-ff-sans)", fontSize: 12, color: "rgba(242,252,255,.72)" }}>{featured.date}</span>}
                </div>
                {isPro ? (
                  <h1 style={{ fontFamily: "var(--ov-ff-display)", fontWeight: 400, fontSize: "clamp(28px, 3vw, 40px)", color: "#F2FCFF", letterSpacing: "-0.025em", lineHeight: 1.1, margin: 0 }}>
                    {featured.title}
                  </h1>
                ) : (
                  <h2 style={{ fontFamily: "var(--ov-ff-display)", fontWeight: 400, fontSize: "clamp(28px, 3vw, 43.2px)", color: "#F2FCFF", letterSpacing: "-0.025em", lineHeight: 1.1, margin: 0 }}>
                    {featured.title}
                  </h2>
                )}
                <p style={{ fontFamily: "var(--ov-ff-sans)", fontSize: 15, lineHeight: 1.7, color: "rgba(242,252,255,.72)", margin: 0, maxWidth: "52ch" }}>
                  {featured.excerpt}
                </p>
                <span style={{ fontFamily: "var(--ov-ff-sans)", fontWeight: 600, fontSize: 14, color: "#70BABF", display: "inline-flex", alignItems: "center", gap: 6, marginTop: 4 }}>
                  Read article <span className="ov-blog-feat-arrow" style={{ transition: "transform .18s ease" }}>→</span>
                </span>
              </div>
              <div style={{ width: "42%", flexShrink: 0, borderRadius: 20, overflow: "hidden", aspectRatio: "4/3" }} className="ov-blog-feat-img">
                <img src={featured.img} alt={featured.title} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform .4s ease" }} className="ov-blog-feat-photo" />
              </div>
            </div>
          </a>
        </div>
      </section>

      {/* ── Filter + grid ─────────────────────────────────────────────────── */}
      <section style={{ background: "var(--ov-surface-tint)" }} className="ov-section">
        <div className="ov-container">

          {!isPro && (
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 40 }}>
              {CONSUMER_CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => { setActiveCategory(cat); setPageIdx(0); }}
                  style={{
                    fontFamily: "var(--ov-ff-sans)", fontWeight: 600, fontSize: 13,
                    padding: "8px 18px", borderRadius: 200, border: "1.5px solid",
                    cursor: "pointer", transition: "all .15s ease",
                    background: activeCategory === cat ? "var(--ov-navy-900)" : "#fff",
                    color: activeCategory === cat ? "#fff" : "var(--ov-navy-900)",
                    borderColor: activeCategory === cat ? "var(--ov-navy-900)" : "rgba(13,31,78,.15)",
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {/* Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }} className="ov-blog-grid">
            {visible.map(p => <PostCard key={`${p.title}-${p.date}`} {...p} />)}
          </div>

          {visible.length === 0 && (
            <p style={{ fontFamily: "var(--ov-ff-sans)", fontSize: 15, color: "var(--ov-grey-600)", textAlign: "center", padding: "60px 0" }}>
              No posts in this category yet.
            </p>
          )}

          {!isPro && totalPages > 1 && (
            <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 40 }}>
              {safePage > 0 && (
                <button
                  onClick={() => setPageIdx(safePage - 1)}
                  style={{ fontFamily: "var(--ov-ff-sans)", fontWeight: 600, fontSize: 13, padding: "10px 22px", borderRadius: 200, border: "1.5px solid rgba(13,31,78,.2)", background: "#fff", color: "#0D1F4E", cursor: "pointer" }}
                >
                  ← Newer Posts
                </button>
              )}
              {safePage < totalPages - 1 && (
                <button
                  onClick={() => setPageIdx(safePage + 1)}
                  style={{ fontFamily: "var(--ov-ff-sans)", fontWeight: 600, fontSize: 13, padding: "10px 22px", borderRadius: 200, border: "1.5px solid rgba(13,31,78,.2)", background: "#fff", color: "#0D1F4E", cursor: "pointer" }}
                >
                  Older Posts →
                </button>
              )}
            </div>
          )}

        </div>
      </section>

      <section className="ov-section" style={{ background: '#fff' }}>
        <div className="ov-container">
          <CTABanner
            eyebrow="Put It Into Practice"
            title="Find the right annuity"
            titleAccent="for your clients."
            body="Competitive guaranteed rates, principal protection, and a dedicated service team — backed by an A (Excellent) A.M. Best rating."
            cta="Explore Products"
            headingStyle={{ fontSize: "clamp(28px, 3vw, 43.2px)", lineHeight: 1.1 }}
            onClick={() => { window.location.hash = 'products'; }}
          />
        </div>
      </section>
    </main>
  );
}
