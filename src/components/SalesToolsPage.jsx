// SalesToolsPage.jsx — Sales Tools (mirrors local /fia-sales-tools/)
import CTABanner from './CTABanner.jsx'

const S = {
  card: { background: '#F2F2F2', borderRadius: 8, padding: 40, display: 'flex', gap: 40, alignItems: 'flex-start', boxSizing: 'border-box' },
  thumb: { width: 280, height: 362, flexShrink: 0, objectFit: 'fill', display: 'block', background: '#fff' },
  h3: { fontFamily: 'var(--ov-ff-display)', fontWeight: 400, fontSize: 20, lineHeight: 1.2, color: '#0D1F4E', margin: '0 0 25px' },
  body: { fontFamily: 'var(--ov-ff-sans)', fontSize: 16, lineHeight: 1.45, color: '#2B3A4F', margin: '0 0 20px' },
  download: { fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 14, color: '#3795F6', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', minHeight: 44 },
}

// Cards in local order: title, description, preview image, PDF link.
const FIA_TOOLS = [
  { title: "Rates That Keep Pace", body: "At Oceanview, we believe your renewal rate should reflect the market conditions at the time your new rate period begins—not what the market looked like years ago when you first purchased your policy.", img: "/assets/local/fia-sales-tools/01.jpg", href: "https://oceanviewlife.my.salesforce.com/sfc/p/6g000005gt9s/a/Pd000002AOXm/qY5M2Zq4jxpbTr9tPEJR_2fDdsmXYNEGCTWs2Tsb3C0" },
  { title: "The New 60/40 Approach", body: "Empower Your Client’s Retirement Strategies In Today’s Dynamic Market", img: "/assets/local/fia-sales-tools/02.jpg", href: "https://oceanviewstg.wpengine.com/wp-content/uploads/2024/09/OceanviewLifeandAnnuity_New6040_Sept202024_Agents.pdf" },
  { title: "Introducing The Retirement Risk Series", body: "Understanding the Four Key Retirement Risks", img: "/assets/local/fia-sales-tools/03.jpg", href: "#retirement-risk" },
  { title: "Introducing Oceanview's Suite of Crediting Strategies", body: "Simplifying Retirement Planning for Every Client", img: "/assets/local/fia-sales-tools/04.jpg", href: "https://oceanviewstg.wpengine.com/wp-content/uploads/2024/08/Introducing-Oceanviews-Suite-of-Crediting-Strategies-Simplifying-Retirement-Planning-for-Every-Client-4.pdf" },
  { title: "Leaving a Legacy", body: "See how a FIA can be used to leave a legacy for heirs and loved ones.", img: "/assets/local/fia-sales-tools/05.jpg", href: "https://oceanviewlife.my.salesforce.com/sfc/p/6g000005gt9s/a/Dm000000sYti/zWZjZSlfYDRgeM9MbD1887bEVY.1WXN2_9q4fAR3rN0" },
  { title: "Index Growth Comparison: 2004-2024", body: "See the last 20 years of growth across the S&P 500, Russell 2000, and Nasdaq-100", img: "/assets/local/fia-sales-tools/06.jpg", href: "https://oceanviewlife.my.salesforce.com/sfc/p/6g000005gt9s/a/Dm0000004HBH/5XWnfnvvpWjkC7InjxdbBQG375FTHYD.uMvny8uAmYU" },
  { title: "Principal Protection & Achieving Long-Term Financial Goals", body: "See how a FIA can be strategically positioned to achieve long-term financial goals all while protecting principal.", img: "/assets/local/fia-sales-tools/07.jpg", href: "https://oceanviewlife.my.salesforce.com/sfc/p/6g000005gt9s/a/Dm000000sYuH/vDpCMtAl5UthCGI6QfxuTHvZAdEbAloUSCknL_k99CQ" },
  { title: "Anchoring Allocations", body: "Learn how allocating your savings across multiple products and durations can “anchor” your money into competitive, guaranteed rates with better liquidity options.", img: "/assets/local/fia-sales-tools/08.jpg", href: "https://oceanviewlife.my.salesforce.com/sfc/p/6g000005gt9s/a/Dm0000004H0c/pgGUmCFRVbXgmIZLJlq.yfHa3IrYXsgD4Mwdz6luqO4" },
  { title: "Getting Back to the Surface", body: "Take a deep dive on overcoming losses and how a higher rate of return is needed to get back to an original account value.", img: "/assets/local/fia-sales-tools/09.jpg", href: "https://oceanviewlife.my.salesforce.com/sfc/p/6g000005gt9s/a/Dm0000004H1V/GF2QNPoU2LPiUl1ffr9r9XBQ9dkGcF_RaPLZrruJjOk" },
  { title: "S&P 500 Crediting Strategy", body: "Learn further details on our S&P 500 crediting strategy", img: "/assets/local/fia-sales-tools/10.jpg", href: "https://oceanviewlife.my.salesforce.com/sfc/p/6g000005gt9s/a/Dm0000004H1h/3JbithH20QxNvUy92dCGZNBGmI4i.KATp2k60dFA4.g" },
  { title: "Russell 2000 Crediting Strategy", body: "Learn further details on our Russell 2000 crediting strategies.", img: "/assets/local/fia-sales-tools/11.jpg", href: "https://oceanviewlife.my.salesforce.com/sfc/p/6g000005gt9s/a/Dm0000004H1g/DqduhZcRb9HUJZhfPYj3D_5_zRcrJtm6RkVJPYYCw5A" },
  { title: "Nasdaq-100 Crediting Strategy", body: "Learn further details on our Nasdaq-100 crediting strategies.", img: "/assets/local/fia-sales-tools/12.jpg", href: "https://oceanviewlife.my.salesforce.com/sfc/p/6g000005gt9s/a/Dm0000004H1f/1R5hvt8tXK_ohfZPgVwUC3V_FckPrZow_PrpHM7Fng4" },
  { title: "S&P 500 Par Rate Strategy Options", body: "Harbourview FIA participation rate options on the S&P 500", img: "/assets/local/fia-sales-tools/13.jpg", href: "https://oceanviewlife.my.salesforce.com/sfc/p/6g000005gt9s/a/3p000000SFPm/4G6277sd25sEt4dQS2EkFPRAMl7JN2DTbxj9r928AaQ" },
  { title: "S&P 500 Cap Rate Strategy Options", body: "Harbourview FIA cap rate options on the S&P 500", img: "/assets/local/fia-sales-tools/14.jpg", href: "https://oceanviewlife.my.salesforce.com/sfc/p/6g000005gt9s/a/Dm0000004H1W/UkRwUdKFfzxV_VoF.jAT.54.kk0U515yTd4mUyY9ykI" },
  { title: "S&P 500 Daily Risk Control 5% Index", body: "Harbourview FIA S&P 500 Daily Risk Control 5% Index", img: "/assets/local/fia-sales-tools/15.jpg", href: "https://oceanviewstg.wpengine.com/wp-content/uploads/2024/02/HV_FIA_Oceanview_-_SP_500_Daily_Risk_5__Strategy_Slip_Sheet_v1.3-7-1.pdf" },
  { title: "S&P 500 Daily Risk Control 10% Index", body: "Harbourview FIA S&P 500 Daily Risk Control 10% Index", img: "/assets/local/fia-sales-tools/16.jpg", href: "https://oceanviewstg.wpengine.com/wp-content/uploads/2024/02/HV_FIA_Oceanview_-_SP_500_Daily_Risk_10__Strategy_Slip_Sheet_v1.3-5-1.pdf" },
]

function ResourceCard({ title, body, img, href }) {
  return (
    <article style={S.card} className="ov-sales-card">
      <img src={img.replace(/^\//, '')} alt={`${title} preview`} loading="lazy" style={S.thumb} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <h3 style={S.h3}>{title}</h3>
        {body && <p style={S.body}>{body}</p>}
        <a href={href} style={S.download} target="_blank" rel="noopener noreferrer">Download</a>
      </div>
    </article>
  )
}

export default function SalesToolsPage() {
  return (
    <main>
      <section style={{ background: '#fff', padding: '80px 0 48px', textAlign: 'center' }}>
        <div className="ov-container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 20 }}>
            <div style={{ width: 18, height: 1, background: '#2494C1', flexShrink: 0 }} />
            <span style={{ fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 10, letterSpacing: '1.4px', textTransform: 'uppercase', color: '#2494C1' }}>For Professionals</span>
          </div>
          <h1 style={{ fontFamily: 'var(--ov-ff-display)', fontWeight: 400, fontSize: 'clamp(32px, 4.5vw, 62px)', letterSpacing: '-0.025em', lineHeight: 1.08, color: '#0D1F4E', margin: '0 auto', maxWidth: '18ch' }}>
            FIA Sales Tools and Resources
          </h1>
          <img src="assets/local/fia-sales-tools/hero.png" alt="FIA sales tools" style={{ width: '100%', maxWidth: 1230, height: 'auto', display: 'block', margin: '32px auto 0', borderRadius: 8 }} />
        </div>
      </section>

      <section style={{ background: '#fff', padding: '0 0 80px' }}>
        <div className="ov-container">
          <div className="ov-sales-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 20 }}>
            {FIA_TOOLS.map(t => <ResourceCard key={t.title} {...t} />)}
          </div>
        </div>
      </section>

      <section className="ov-section" style={{ background: 'var(--ov-surface-tint)' }}>
        <div className="ov-container">
          <CTABanner
            eyebrow="Support"
            title="Need additional"
            titleAccent="support?"
            body="Our Sales & Marketing team is available to help you find the right materials. Reach us at 1-833-656-7455."
            cta="View Agent FAQs"
            onClick={() => { window.location.hash = 'agent-faqs' }}
          />
        </div>
      </section>
    </main>
  )
}
