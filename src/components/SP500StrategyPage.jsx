import { PillMint, PillGhost } from './Buttons.jsx'
import { TrendingUp } from 'lucide-react'
import CTABanner from './CTABanner.jsx'
import { Eyebrow } from './common.jsx'

const S = {
  h2: { fontFamily: 'var(--ov-ff-display)', fontWeight: 400, fontSize: 'clamp(30px,3vw,43.2px)', color: '#0D1F4E', letterSpacing: '-0.025em', lineHeight: 1.1, margin: 0 },
  h2Light: { fontFamily: 'var(--ov-ff-display)', fontWeight: 400, fontSize: 'clamp(30px,3vw,43.2px)', color: '#F2FCFF', letterSpacing: '-0.025em', lineHeight: 1.1, margin: 0 },
  accent: { fontStyle: 'normal', color: '#70BABF' },
  accentLight: { fontStyle: 'normal', color: '#2494C1' },
  body: { fontFamily: 'var(--ov-ff-sans)', fontSize: 16, color: '#374151', lineHeight: '25.6px', margin: 0 },
  bodyDark: { fontFamily: 'var(--ov-ff-sans)', fontSize: 16, color: 'rgba(242,252,255,.72)', lineHeight: '25.6px', margin: 0 },
  iconTile: { width: 44, height: 44, borderRadius: 10, background: 'rgba(36,148,193,.12)', border: '1px solid rgba(36,148,193,.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  cardTeal: { background: 'rgba(112,186,191,0.2)', borderRadius: 14, border: '1px solid rgba(112,186,191,.25)', padding: '28px 32px' },
  cardDark: { background: 'rgba(255,255,255,.05)', borderRadius: 16, border: '1px solid rgba(255,255,255,.08)', padding: '28px 32px', display: 'flex', flexDirection: 'column', gap: 12 },
  h3: { fontFamily: 'var(--ov-ff-display)', fontWeight: 400, fontSize: 20, color: '#0D1F4E', letterSpacing: '-0.5px', lineHeight: '23.2px', margin: 0 },
  h3Dark: { fontFamily: 'var(--ov-ff-display)', fontWeight: 400, fontSize: 20, color: '#F2FCFF', letterSpacing: '-0.5px', lineHeight: '23.2px', margin: 0 },
  cardDesc: { fontFamily: 'var(--ov-ff-sans)', fontSize: 14, color: 'rgba(242,252,255,.72)', lineHeight: '22.4px', margin: 0 },
  specLink: { fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 15, color: '#70BABF', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 'auto', paddingTop: 4 },
}

function FeatureList({ features, dark }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {features.map((f, i) => (
        <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', padding: '10px 0', borderTop: i > 0 ? `1px solid ${dark ? 'rgba(255,255,255,.08)' : 'rgba(36,148,193,.12)'}` : 'none' }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0, marginTop: 3 }}>
            <circle cx="7" cy="7" r="6.5" stroke={dark ? '#70BABF' : '#2494C1'} strokeOpacity={dark ? '0.5' : '0.3'} />
            <path d="M4.5 7L6.5 9L9.5 5" stroke={dark ? '#70BABF' : '#2494C1'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span style={{ fontFamily: 'var(--ov-ff-sans)', fontSize: 14, lineHeight: '22.4px', color: dark ? 'rgba(242,252,255,.72)' : '#4A5568' }}>{f}</span>
        </div>
      ))}
    </div>
  )
}

const STRATEGIES = [
  {
    name: 'Annual Point to Point with Cap Rate',
    term: '1-Year Term',
    desc: 'Measures index performance from one anniversary to the next. Growth is credited up to a declared cap rate.',
    specUrl: 'https://oceanviewlife.my.salesforce.com/sfc/p/#6g000005gt9s/a/Dm0000004H1W/UkRwUdKFfzxV_VoF.jAT.54.kk0U515yTd4mUyY9ykI',
  },
  {
    name: 'Annual Point to Point with Participation Rate',
    term: '1-Year Term',
    desc: 'Credits a declared percentage of the index gain each year — no cap ceiling, participation rate applies instead.',
    specUrl: 'https://oceanviewlife.my.salesforce.com/sfc/p/#6g000005gt9s/a/3p000000SFPm/4G6277sd25sEt4dQS2EkFPRAMl7JN2DTbxj9r928AaQ',
  },
  {
    name: '2-Year Point to Point with Participation Rate',
    term: '2-Year Term',
    desc: 'Measures index performance over a two-year window, allowing for smoother participation over a longer interval.',
    specUrl: 'https://oceanviewlife.my.salesforce.com/sfc/p/#6g000005gt9s/a/3p000000SFPm/4G6277sd25sEt4dQS2EkFPRAMl7JN2DTbxj9r928AaQ',
  },
  {
    name: 'Monthly Average with Annual Cap Rate',
    term: '1-Year Term',
    desc: 'Averages the S&P 500 value across each month of the contract year, then credits gains up to an annual cap.',
    specUrl: 'https://oceanviewlife.my.salesforce.com/sfc/p/#6g000005gt9s/a/Dm0000004H1W/UkRwUdKFfzxV_VoF.jAT.54.kk0U515yTd4mUyY9ykI',
  },
  {
    name: 'Daily Risk Control 5% — Participation Rate',
    term: 'Risk-Controlled',
    desc: 'Tracks a volatility-managed version of the index targeting 5% daily volatility. Credits a participation rate on gains.',
    specUrl: 'https://oceanviewlife.my.salesforce.com/sfc/p/6g000005gt9s/a/Pd000000Biwz/7OOYZhxz5pMxS7Bgu6TJUMGoIsUu8QGJ7nXtn_pT2LA',
  },
  {
    name: 'Daily Risk Control 10% — Participation Rate',
    term: 'Risk-Controlled',
    desc: 'Tracks a volatility-managed version of the index targeting 10% daily volatility. Credits a participation rate on gains.',
    specUrl: 'https://oceanviewlife.my.salesforce.com/sfc/p/6g000005gt9s/a/Pd000002VzAv/CGbDg3sy.bhVtyHHMmtYQIqENqPX4CFCyAnmHmrDU7A',
  },
  {
    name: 'Equal Weight — Allocation Option',
    term: 'Risk-Controlled',
    desc: 'With Equal Weight, your allocation is divided equally. A simplified approach to diversified allocation within a fixed indexed annuity.',
    specUrl: 'https://oceanviewlife.my.salesforce.com/sfc/p/6g000005gt9s/a/Pd000004Oo1N/bzYmVZfoirSqBIdTqJKU260cs0.X.oGjt2D_hPMXw8E',
  },
]

export default function SP500StrategyPage() {
  return (
    <main className="strategy-page">
      {/* Hero */}
      <section style={{ background: '#fff', padding: '80px 0 64px', textAlign: 'center' }}>
        <div className="ov-container">
          <a
            href="#harbourview-fia"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 20, fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 13, lineHeight: '29px', color: 'var(--ov-navy-600)', textDecoration: 'none' }}
          >
            ← Back to Harbourview FIA
          </a>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 20 }}>
            <div style={{ width: 18, height: 1, background: '#2494C1', flexShrink: 0 }} />
            <span style={{ fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 10, letterSpacing: '1.4px', textTransform: 'uppercase', color: '#2494C1' }}>Crediting Strategies</span>
          </div>
          <h1 style={{ fontFamily: 'var(--ov-ff-display)', fontWeight: 400, fontSize: 'clamp(35px,4vw,57.6px)', letterSpacing: '-0.025em', lineHeight: 1.16, color: '#0D1F4E', margin: '0 auto 24px', maxWidth: '22ch' }}>
            S&P 500 Index Strategy
          </h1>
          <p style={{ fontFamily: 'var(--ov-ff-sans)', fontSize: 18, lineHeight: '29.7px', color: '#374151', margin: '0 auto', maxWidth: '54ch' }}>
            Six crediting strategies linked to the S&P 500 Index — offering the broadest large-cap U.S. equity exposure available on the Harbourview Fixed Indexed Annuity.
          </p>
        </div>
      </section>

      {/* Section 1: About the Index */}
      <section style={{ background: '#fff' }} className="ov-section">
        <div className="ov-container">
          <div style={{ display: 'flex', gap: 64, alignItems: 'flex-start', flexWrap: 'wrap' }} className="ov-split-row">
            <div style={{ flex: '1 1 300px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div style={S.iconTile}>
                <TrendingUp size={20} color="#2494C1" strokeWidth={1.75} />
              </div>
              <Eyebrow>About the Index</Eyebrow>
              <h2 style={S.h2}>
                The most widely followed <em style={S.accentLight}>equity benchmark in the world.</em>
              </h2>
            </div>
            <div style={{ flex: '1 1 300px', minWidth: 0 }}>
              <div style={S.cardTeal}>
                <h3 style={S.h3}>S&P 500 Key Facts</h3>
                <div style={{ marginTop: 16 }}>
                  <FeatureList features={[
                    '500 of the largest U.S. companies, representing ~80% of U.S. equity market capitalization',
                    'Diversified across all 11 GICS sectors — not concentrated in any single industry',
                    'One of the most liquid and transparent indexes globally, with a 60+ year track record',
                    'Six distinct crediting strategies available on the Harbourview FIA — more than any other index offered',
                    'Risk-controlled variants smooth volatility, making index performance more predictable for crediting purposes',
                  ]} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Available Strategies */}
      <section style={{ background: 'var(--ov-navy-1000)' }} className="ov-section">
        <div className="ov-container">
          <div style={{ marginBottom: 48 }}>
            <Eyebrow light>Available Strategies</Eyebrow>
            <h2 style={{ ...S.h2Light, marginBottom: 14 }}>
              Six ways to participate in <em style={S.accent}>S&P 500 growth.</em>
            </h2>
            <p style={{ ...S.bodyDark, maxWidth: '58ch' }}>
              Each strategy uses a different method to measure and credit index performance. The right choice depends on the client’s timeline, rate environment, and preference for certainty vs. upside potential.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 24 }} className="ov-risk-grid">
            {STRATEGIES.map((s, i) => (
              <div key={i} style={S.cardDark}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
                  <h3 style={S.h3Dark}>{s.name}</h3>
                  <span style={{ fontFamily: 'var(--ov-ff-sans)', fontSize: 11, fontWeight: 600, lineHeight: '17.6px', color: '#70BABF', background: 'rgba(112,186,191,.12)', border: '1px solid rgba(112,186,191,.2)', borderRadius: 99, padding: '3px 10px', whiteSpace: 'nowrap', flexShrink: 0 }}>{s.term}</span>
                </div>
                <p style={S.cardDesc}>{s.desc}</p>
                <a href={s.specUrl} target="_blank" rel="noopener noreferrer" style={S.specLink}>Explore Spec Sheet</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Why S&P 500 */}
      <section style={{ background: '#fff' }} className="ov-section">
        <div className="ov-container">
          <div style={{ display: 'flex', gap: 64, alignItems: 'center', flexWrap: 'wrap' }} className="ov-split-row">
            <div style={{ flex: '1 1 280px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div>
                <Eyebrow>Why This Index</Eyebrow>
                <h2 style={{ ...S.h2, marginBottom: 14 }}>
                  Broad participation, <em style={{ fontStyle: 'normal', color: '#2494C1' }}>with a guaranteed floor.</em>
                </h2>
              </div>
              <p style={S.body}>
                Linking a crediting strategy to the S&P 500 gives clients exposure to the full breadth of U.S. large-cap equity performance — without the risk of losing principal to a market downturn. The zero-floor guarantee means that even in a year when the S&P 500 drops 30%, the contract value does not decline. When the index recovers, the contract participates in the upside from a protected base.
              </p>
              <FeatureList features={[
                'Broadest available index on the Harbourview FIA — 6 strategy options to match any risk profile',
                'Risk-controlled variants reduce declared-rate volatility year to year',
                'No direct market investment — principal is protected regardless of index performance',
                'Cap and participation rates are declared in advance, so clients know the potential outcome before selecting a strategy',
              ]} />
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', paddingTop: 8 }}>
                <PillMint onClick={() => { window.location.hash = 'harbourview-fia' }}>Explore Harbourview FIA</PillMint>
                <PillGhost onClick={() => { window.location.hash = 'contact' }}>Talk to a Specialist</PillGhost>
                <a
                  href="https://oceanviewlife.my.salesforce.com/sfc/p/6g000005gt9s/a/Dm0000004H1h/3JbithH20QxNvUy92dCGZNBGmI4i.KATp2k60dFA4.g"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ov-btn ov-btn--ghost ov-btn--sm"
                >
                  Download Spec Sheet
                </a>
              </div>
            </div>
            <div style={{ flex: '1 1 280px', minWidth: 0 }}>
              <img src="assets/local/strategies/Fixed-Interest-Strategy-Hero.jpg" alt="Couple planning retirement" loading="lazy" style={{ width: '100%', borderRadius: 20, display: 'block' }} />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="ov-section" style={{ background: 'var(--ov-surface-tint)' }}>
        <div className="ov-container">
          <CTABanner
            eyebrow="Next Step"
            title="See all Harbourview FIA"
            titleAccent="crediting strategies."
            headingStyle={{ fontSize: 'clamp(30px,3vw,43.2px)', lineHeight: 1.1, letterSpacing: '-1.08px' }}
            accentStyle={{ letterSpacing: '-1.08px' }}
            body="The Harbourview FIA offers S&P 500, Nasdaq-100, Russell 2000, and Fixed Interest strategies — giving clients the flexibility to build the right index mix for their retirement goals."
            cta="View the Harbourview FIA"
            onClick={() => { window.location.hash = 'harbourview-fia' }}
          />
        </div>
      </section>
    </main>
  )
}
