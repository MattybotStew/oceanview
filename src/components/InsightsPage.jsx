import CTABanner from './CTABanner.jsx'
import { PillMint, PillGhost } from './Buttons.jsx'

// ── Data ─────────────────────────────────────────────────────────────────────

const FEATURED = {
  eyebrow: "Featured Series",
  title: "The Four Risks That Can Undermine Any Retirement Plan.",
  desc: "Market risk, longevity risk, inflation, and interest rate risk — our Retirement Risk Series examines each one and explains how Fixed Indexed Annuities provide a buffer.",
  img: "assets/local/insights/featured-hiking-couple.jpg",
  alt: "Couple hiking along a scenic trail near historic ruins, symbolizing retirement planning with Life Annuities, FIAs, MYGAs, and long-term financial security.",
  href: "#retirement-risk",
};

const ARTICLES = [
  {
    eyebrow: "Retirement Risk",
    meta: "Retirement Risk Series 4 Articles",
    title: "Market Risk",
    desc: "Market risk, also known as systematic risk, refers to the potential for investment losses due to factors that affect the overall performance of financial markets.",
    img: "assets/local/insights/market-risk.webp",
    href: "#rrs-market-risk",
  },
  {
    eyebrow: "Retirement Risk",
    meta: "6 min read",
    title: "Longevity Risk",
    desc: "Longevity Risk is the potential financial risk that individuals may outlive their retirement savings. As life expectancy increases, so does the importance of planning for a longer retirement period.",
    img: "assets/local/insights/longevity-risk.jpg",
    href: "#rrs-longevity-risk",
  },
  {
    eyebrow: "Retirement Risk",
    meta: "6 min read",
    title: "Inflation Risk",
    desc: "Inflation risk is the potential for the purchasing power of money to decrease over time due to rising prices of goods and services.",
    img: "assets/local/insights/inflation-risk.webp",
    href: "#rrs-inflation-risk",
  },
  {
    eyebrow: "Retirement Risk",
    meta: "6 min read",
    title: "Interest Rate Risk",
    desc: "Interest rate risk is the potential for changes in interest rates to impact the value of investments or the income generated from those investments. This can make retirement challenging.",
    img: "assets/local/insights/interest-rate-risk.webp",
    href: "#rrs-interest-rate-risk",
  },
  {
    eyebrow: "Life Events",
    meta: "Life Events Series 4 articles",
    title: "Approaching Retirement",
    desc: "The 5-10 years leading up to retirement mark an essential planning period.",
    img: "assets/local/insights/approaching-retirement.webp",
    href: "#les-approaching-retirement",
  },
  {
    eyebrow: "Life Events",
    meta: "5 min read",
    title: "Market Volatility",
    desc: "Market volatility is a normal aspect of investing, yet its effects become increasingly critical as you near or enter retirement.",
    img: "assets/local/insights/market-volatility.webp",
    href: "#les-market-volatility",
  },
  {
    eyebrow: "Life Events",
    meta: "5 min read",
    title: "Financial Windfall",
    desc: "Receiving a substantial sum—through inheritance, business sales, real estate transactions, or other unexpected sources—offers enhanced financial security but also demands careful management.",
    img: "assets/local/insights/financial-windfall.webp",
    href: "#les-financial-windfall",
  },
  {
    eyebrow: "Life Events",
    meta: "6 min read",
    title: "Career Transitions",
    desc: "Career transitions affect your financial life in multiple ways, often creating both immediate pressures and strategic planning opportunities.",
    img: "assets/local/insights/career-transitions.webp",
    href: "#les-career-transitions",
  },
  {
    eyebrow: "Research",
    meta: "White Paper",
    title: "The Financial Impact of Alzheimer's",
    desc: "Alzheimer’s disease is a devastating diagnosis that affects millions of individuals and families worldwide.",
    img: "assets/local/insights/alzheimers-impact.webp",
    href: "#alzheimers-awareness",
  },
];

const BADGE_STYLES = {
  "Retirement Risk": { bg: "rgba(160,74,26,.10)", color: "#A04A1A" },
  "Life Events":     { bg: "rgba(42,124,79,.10)", color: "#1E6B42" },
  "Research":        { bg: "rgba(36,148,193,.10)", color: "#1A7FAA" },
};

// ── Components ────────────────────────────────────────────────────────────────

function ArticleCard({ eyebrow, meta, title, desc, img, href }) {
  const badge = BADGE_STYLES[eyebrow] || { bg: "rgba(36,148,193,.10)", color: "#1A7FAA" };
  return (
    <a href={href} style={{ textDecoration: "none" }} className="ov-insight-card">
      <div style={{
        background: "#fff",
        borderRadius: 16,
        overflow: "hidden",
        border: "1px solid rgba(13,31,78,.07)",
        boxShadow: "0 2px 12px rgba(13,31,78,.05)",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        transition: "transform .18s ease, box-shadow .18s ease",
      }}>
        <div style={{ position: "relative", overflow: "hidden", aspectRatio: "16/9", flexShrink: 0 }}>
          <img src={img} alt={title} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform .4s ease" }} className="ov-insight-img" />
        </div>
        <div style={{ padding: "24px 24px 28px", display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <span style={{ background: badge.bg, color: badge.color, borderRadius: 200, padding: "3px 10px", fontFamily: "var(--ov-ff-sans)", fontWeight: 600, fontSize: 10, letterSpacing: "1.1px", textTransform: "uppercase", whiteSpace: "nowrap" }}>
              {eyebrow}
            </span>
            {meta && <span style={{ fontFamily: "var(--ov-ff-sans)", fontSize: 12, color: "#6B7280" }}>{meta}</span>}
          </div>
          <h3 style={{ fontFamily: "var(--ov-ff-display)", fontWeight: 400, fontSize: 19, color: "#0D1F4E", margin: 0, letterSpacing: "-0.015em", lineHeight: 1.25 }}>
            {title}
          </h3>
          <p style={{ fontFamily: "var(--ov-ff-sans)", fontSize: 16, lineHeight: 1.6, color: "#374151", margin: 0, flex: 1 }}>
            {desc}
          </p>
          <span style={{ fontFamily: "var(--ov-ff-sans)", fontWeight: 600, fontSize: 13, color: "#1A3070", display: "inline-flex", alignItems: "center", gap: 5, marginTop: 4 }}>
            Read <span className="ov-insight-arrow" style={{ transition: "transform .18s ease" }}>→</span>
          </span>
        </div>
      </div>
    </a>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────

export default function InsightsPage() {
  return (
    <main>
      {/* ── Featured ──────────────────────────────────────────────────────── */}
      <section style={{ background: "var(--ov-navy-1000)" }} className="ov-section">
        <div className="ov-container">
          <div style={{ display: "flex", gap: 64, alignItems: "center" }} className="ov-insight-featured">
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 18, height: 1, background: "rgba(112,186,191,.6)", flexShrink: 0 }} />
                <span style={{ fontFamily: "var(--ov-ff-sans)", fontWeight: 600, fontSize: 10, letterSpacing: "1.4px", textTransform: "uppercase", color: "#70BABF" }}>
                  {FEATURED.eyebrow}
                </span>
              </div>
              <h1 style={{ fontFamily: "var(--ov-ff-display)", fontWeight: 400, fontSize: "clamp(30px, 3vw, 43.2px)", color: "#F2FCFF", letterSpacing: "-0.025em", lineHeight: 1.1, margin: 0 }}>
                {FEATURED.title}
              </h1>
              <p style={{ fontFamily: "var(--ov-ff-sans)", fontSize: 16, lineHeight: 1.6, color: "rgba(242,252,255,.72)", margin: 0, maxWidth: "52ch" }}>
                {FEATURED.desc}
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 4 }}>
                <PillMint onClick={() => { window.location.hash = FEATURED.href.slice(1); }}>Read the Series</PillMint>
                <PillGhost light onClick={() => { window.location.hash = 'white-papers'; }}>View White Papers</PillGhost>
              </div>
            </div>
            <div style={{ width: "42%", flexShrink: 0, borderRadius: 20, overflow: "hidden", aspectRatio: "4/3" }} className="ov-insight-feat-img">
              <img src={FEATURED.img} alt={FEATURED.alt} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            </div>
          </div>
        </div>
      </section>

      {/* ── Articles grid ─────────────────────────────────────────────────── */}
      <section style={{ background: "var(--ov-surface-tint)" }} className="ov-section">
        <div className="ov-container">
          <div style={{ marginBottom: 40 }}>
            <h2 style={{ fontFamily: "var(--ov-ff-display)", fontWeight: 400, fontSize: "clamp(28px, 3vw, 43.2px)", color: "#0D1F4E", letterSpacing: "-0.02em", lineHeight: 1.1, margin: "0 0 8px" }}>
              All Insights
            </h2>
            <p style={{ fontFamily: "var(--ov-ff-sans)", fontSize: 16, lineHeight: 1.6, color: "#374151", margin: 0 }}>
              Series, white papers, and standalone articles for advisors and their clients.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }} className="ov-insights-grid">
            {ARTICLES.map(a => <ArticleCard key={a.title} {...a} />)}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────────── */}
      <section className="ov-section" style={{ background: "#fff" }}>
        <div className="ov-container">
          <CTABanner
            eyebrow="Put It Into Practice"
            title="Retirement confidence starts"
            titleAccent="with the right strategy."
            body="Discover how Oceanview's annuity products help clients secure predictable income with principal protection."
            cta="Compare Products"
            headingStyle={{ fontSize: "clamp(28px, 3vw, 43.2px)", lineHeight: 1.1 }}
            onClick={() => { window.location.hash = 'products'; }}
          />
        </div>
      </section>
    </main>
  );
}
