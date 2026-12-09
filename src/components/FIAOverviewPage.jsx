import { TextLink, PillMint, PillGhost } from './Buttons.jsx'
import CTABanner from './CTABanner.jsx'
import { Eyebrow } from './common.jsx'

const S = {
  h2:         { fontFamily: 'var(--ov-ff-display)', fontWeight: 400, fontSize: 'clamp(30px,3vw,43.2px)', color: '#0D1F4E', letterSpacing: '-0.025em', lineHeight: 1.1, margin: 0 },
  accentLight:{ fontStyle: 'normal', color: '#2494C1' },
  body:       { fontFamily: '"Manrope", "PP Mori", "DM Sans", Inter, system-ui, sans-serif', fontSize: 14, color: '#374151', lineHeight: 1.65, margin: 0 },
  bodySans:   { fontFamily: 'var(--ov-ff-sans)', fontSize: 16, color: '#374151', lineHeight: 1.6, margin: 0 },
  card1:      { background: 'rgba(113,186,191,0.2)', borderRadius: 14, padding: '20px 24px' },
  card1H3:    { fontFamily: 'var(--ov-ff-display)', fontWeight: 400, fontSize: 20, color: '#0D1F4E', letterSpacing: '-0.5px', lineHeight: '23.2px', margin: '0 0 12px' },
  card1Body:  { fontFamily: 'var(--ov-ff-sans)', fontSize: 14.5, color: '#4A5568', lineHeight: '21.75px', margin: 0 },
  prdCard:    { background: '#fff', border: '1px solid rgba(13,31,78,0.08)', borderRadius: 16, padding: '28px 32px 32px', display: 'flex', flexDirection: 'column', gap: 16, boxShadow: '0 2px 12px rgba(13,31,78,.04)' },
  prdEyebrow: { fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 10, letterSpacing: '1.2px', textTransform: 'uppercase', color: '#2494C1', marginBottom: 8 },
  prdH3:      { fontFamily: '"Cormorant Garamond", var(--ov-ff-display)', fontWeight: 400, fontSize: 22, color: '#0D1F4E', letterSpacing: '-0.33px', lineHeight: '26.4px', margin: 0 },
  prdBullets: { background: 'rgba(112,186,191,0.12)', borderRadius: 10, padding: '14px 18px' },
  prdCbLabel: { fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 10, letterSpacing: '1.2px', textTransform: 'uppercase', color: '#2494C1', lineHeight: '16px', marginBottom: 10 },
  prdCbItem:  { display: 'flex', gap: 8, alignItems: 'flex-start', padding: '6px 0 8px', borderTop: '1px solid rgba(36,148,193,.10)' },
  prdCbText:  { fontFamily: 'var(--ov-ff-sans)', fontSize: 13, color: '#4A5568', lineHeight: '19.5px', margin: 0 },
}

const CHECK_SM = (
  <svg width="8" height="9" viewBox="0 0 8 9" fill="none" style={{ flexShrink: 0, marginTop: 4 }}>
    <path d="M1 4.5L3 6.5L7 2.5" stroke="#2494C1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

function FeatureList({ features }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {features.map((f, i) => (
        <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', padding: '10px 0', borderTop: i > 0 ? '1px solid rgba(36,148,193,.12)' : 'none' }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0, marginTop: 3 }}>
            <circle cx="7" cy="7" r="6.5" stroke="#2494C1" strokeOpacity="0.3" />
            <path d="M4.5 7L6.5 9L9.5 5" stroke="#2494C1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span style={{ fontFamily: 'var(--ov-ff-sans)', fontSize: 14, lineHeight: '22.4px', color: '#4A5568' }}>{f}</span>
        </div>
      ))}
    </div>
  )
}

const FIA_LINE = [
  {
    eyebrow: 'Balanced Accumulation',
    title: 'Harbourview FIA',
    tagline: 'Balanced growth potential linked to market indexes, with 100% principal protection against market downturns. Multiple crediting strategies designed for long-term accumulation.',
    features: ['Multiple index crediting strategies', 'Zero-floor principal protection', 'Death benefit for named beneficiaries'],
    route: 'harbourview-fia',
  },
  {
    eyebrow: 'Guaranteed Cap',
    title: 'CapLock™ FIA',
    tagline: 'Your cap. Your term. Locked. CapLock provides greater certainty through selected strategies that guarantee the declared cap rate for the entire surrender-charge period.',
    features: ['Cap rate locked for the full surrender period', 'No annual cap resets or surprises', 'Multiple crediting strategy options'],
    route: 'caplock',
  },
]

export default function FIAOverviewPage() {
  return (
    <main className="fia-overview-page">
      {/* Hero */}
      <section style={{ background: '#fff', padding: '80px 0 64px', textAlign: 'center' }}>
        <div className="ov-container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 20 }}>
            <div style={{ width: 18, height: 1, background: '#2494C1', flexShrink: 0 }} />
            <span style={{ fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 10, letterSpacing: '1.4px', textTransform: 'uppercase', color: '#2494C1' }}>Products</span>
          </div>
          <h1 style={{ fontFamily: 'var(--ov-ff-display)', fontWeight: 400, fontSize: 'clamp(35px,4vw,57.6px)', letterSpacing: '-0.025em', lineHeight: 1.16, color: '#0D1F4E', margin: '0 auto 20px', maxWidth: '24ch' }}>
            Fixed Indexed Annuities
          </h1>
          <p style={{ fontFamily: 'var(--ov-ff-sans)', fontSize: 18, lineHeight: '29.7px', color: '#374151', margin: '0 auto', maxWidth: 618 }}>
            Index-linked growth potential with a zero-percent floor — three products built for different ways clients want to balance upside and certainty.
          </p>
        </div>
      </section>

      {/* How FIAs work */}
      <section style={{ background: '#fff' }} className="ov-section">
        <div className="ov-container">
          <div style={{ display: 'flex', gap: 56, alignItems: 'center', flexWrap: 'wrap' }} className="ov-split-row">
            <div style={{ flex: '1 1 320px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div>
                <Eyebrow>How They Work</Eyebrow>
                <h2 style={{ ...S.h2, marginBottom: 14 }}>
                  Market-linked growth. <em style={S.accentLight}>Zero market risk.</em>
                </h2>
              </div>
              <p style={S.body}>
                A Fixed Indexed Annuity credits interest based on the performance of a market index — without ever directly investing in the market. If the index falls, a built-in zero-percent floor means the account value never declines due to index loss.
              </p>
              <FeatureList features={[
                'Interest credited based on index performance, subject to a cap, participation rate, or spread',
                'Zero-floor protection — account value cannot decrease due to negative index performance',
                'Tax-deferred growth compounds over the life of the contract',
                'Multiple crediting strategies let clients diversify how interest is calculated',
              ]} />
            </div>
            <div className="fia-overview-cards-col" style={{ display: 'flex', flexDirection: 'column', gap: 16, minWidth: 0 }}>
              {[
                { title: 'Index-Linked Upside', body: 'credits are calculated in part based on the performance of market indexes like the S&P 500, Nasdaq-100, or Russell 2000**, subject to applicable crediting terms.' },
                { title: 'Zero-Floor Protection', body: 'A market downturn can never reduce account value due to index loss — principal is always protected.' },
                { title: 'Locked-In Strategy Terms', body: 'Caps, participation rates, and spreads are declared for each crediting term and guaranteed for that period.' },
              ].map((f, i) => (
                <div key={i} style={S.card1}>
                  <h3 className="fia-overview-card-h3" style={S.card1H3}>{f.title}</h3>
                  <p className="fia-overview-card-p" style={S.card1Body}>{f.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Compare the line — light tint section with white cards (matches local WP) */}
      <section style={{ background: 'var(--ov-surface-tint)' }} className="ov-section">
        <div className="ov-container">
          <div style={{ marginBottom: 48 }}>
            <Eyebrow>Two FIA Products, Multiple Crediting Strategies</Eyebrow>
            <h2 style={{ ...S.h2, marginBottom: 14 }}>
              Find the right fit <em style={S.accentLight}>for your client.</em>
            </h2>
            <p style={S.bodySans}>
              Every Oceanview FIA shares the same zero-floor protection — they differ in how upside is structured.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 24 }} className="ov-risk-grid">
            {FIA_LINE.map((p, i) => (
              <div key={i} style={S.prdCard}>
                <div>
                  <div style={S.prdEyebrow}>{p.eyebrow}</div>
                  <h3 style={S.prdH3}>{p.title}</h3>
                </div>
                <p style={{ ...S.body, flex: 1 }}>{p.tagline}</p>
                <div style={S.prdBullets}>
                  <div style={S.prdCbLabel}>Highlights</div>
                  {p.features.map((b, j) => (
                    <div key={j} style={{ ...S.prdCbItem, ...(j === 0 ? { borderTop: 'none' } : {}) }}>
                      {CHECK_SM}
                      <p className="fia-overview-bullet" style={S.prdCbText}>{b}</p>
                    </div>
                  ))}
                </div>
                <TextLink style={{ marginTop: 'auto', paddingTop: 8, fontSize: 13 }} color="#1A3070" onClick={() => { window.location.hash = p.route; }}>
                  Explore {p.title}
                </TextLink>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compare in detail */}
      <section className="ov-section" style={{ background: '#fff' }}>
        <div className="ov-container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>
            <div>
              <Eyebrow>Side-by-Side</Eyebrow>
              <h2 style={{ ...S.h2, fontSize: 'clamp(28px,3vw,42px)', letterSpacing: '-0.84px', marginBottom: 8 }}>Want the full comparison?</h2>
              <p style={{ fontFamily: 'var(--ov-ff-sans)', fontSize: 15, lineHeight: '24px', color: '#374151', margin: 0, maxWidth: '54ch' }}>
                See cap rates, participation rates, and guarantees compared side-by-side on the Client Resources comparison tool.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <PillMint style={{ fontSize: 15 }} onClick={() => { window.location.hash = 'client-resources?tab=comparisons'; }}>View Comparisons</PillMint>
              <PillGhost style={{ fontSize: 15 }} onClick={() => { window.location.hash = 'products'; }}>All Products</PillGhost>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="ov-section" style={{ background: 'var(--ov-surface-tint)' }}>
        <div className="ov-container">
          <CTABanner
            title="Not sure which FIA"
            titleAccent="fits your client?"
            headingStyle={{ fontSize: 'clamp(30px,3vw,43.2px)', lineHeight: 1.1, letterSpacing: '-1.08px' }}
            accentStyle={{ letterSpacing: '-1.08px' }}
            body="Talk to a financial professional or contact our team to find the strategy that fits your client's goals and risk tolerance."
            cta="Contact Us"
            onClick={() => { window.location.hash = 'contact'; }}
          />
        </div>
      </section>
    </main>
  )
}
