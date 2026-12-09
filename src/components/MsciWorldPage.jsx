// MsciWorldPage.jsx — MSCI World FIA crediting strategy, laid out to match local.
// Copy is taken from local (see src/data/localPages/products-msci-world-fixed-indexed-annuity.json);
// the spec rows are the local table. Route: #msci-world-fixed-indexed-annuity.
import PageHero from './PageHero.jsx'
import { LOCAL_PAGES } from '../data/localPages/index.js'

const DATA = LOCAL_PAGES['msci-world-fixed-indexed-annuity']
const SALESFORCE_PDF = 'https://oceanviewlife.my.salesforce.com/sfc/p/6g000005gt9s/a/Pd000004OjMg/axrPMyxR9jEoW.nP7bbkufiOE6HLcUXjloKQ3XBAIR4'
const SALESFORCE_BROCHURE = 'https://oceanviewlife.my.salesforce.com/sfc/p/6g000005gt9s/a/Dm0000004H1C/vkXAPnkLEirSCD4ixkqBIUACGzeyl86VKP05hTpLlLw'

const SPEC_ROWS = [
  ['Premium Requirements', 'Minimum $20,000'],
  ['Issue Ages', '3, 5-Year: up to age 89 + 364 days. 7, 10-Year: up to age 84 + 364 days (non-qualified and qualified assets).'],
  ['Guaranteed Period Options', '3, 5, 7, and 10 years'],
  ['Withdrawals', '10% of Contract Value on or after the first year of the Contract anniversary without a Surrender Charge penalty. Minimum withdrawal amount: $250.'],
  ['Death Benefit', 'Account Value (no MVA or Surrender Charges) or Spousal continuation option.'],
  ['Free Look Period', '20 days to cancel your contract by returning it to the issuing company for a full refund of purchase payment. Some states allow 30 days.'],
  ['Market Value Adjustment (MVA)', 'A positive or negative adjustment based on the current interest rate environment at the time of withdrawal. Applies if you access more than the 10% free withdrawal before the end of the initial interest rate guarantee period. Does not apply after the surrender charge period, to 10% free withdrawals, the death benefit, or when the contract is annuitized.'],
]

const PRODUCTS = [
  { label: 'Harbourview (MYGA)', route: 'harbourview-myga' },
  { label: 'Sky Harbourview (MYGA)', route: 'sky-harbourview-myga' },
  { label: 'Harbourview (FIA)', route: 'harbourview-fia' },
  { label: 'S&P 500 Crediting Strategy (FIA)', route: 'sp500-strategy' },
  { label: 'Nasdaq-100 Crediting Strategy (FIA)', route: 'nasdaq-strategy' },
  { label: 'Russell 2000 Crediting Strategy (FIA)', route: 'russell-strategy' },
]

// Paragraphs for a section, dropping the short sidebar labels that local renders as navigation.
const paras = (i) => DATA.sections[i].items.filter((it) => it.type === 'p' && it.t.length > 40).map((it) => it.t)

const S = {
  navy: { background: 'var(--ov-navy-1000)', padding: '64px 0' },
  white: { background: '#fff', padding: '64px 0' },
  tint: { background: 'var(--ov-surface-tint, #F2FCFF)', padding: '64px 0' },
  eyebrow: { fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#70BABF', margin: '0 0 12px' },
  h2: { fontFamily: 'var(--ov-ff-display)', fontWeight: 800, fontSize: 'clamp(28px, 3.2vw, 42px)', lineHeight: 1.1, letterSpacing: '-0.02em', color: '#F2FCFF', margin: '0 0 18px' },
  h2Dark: { fontFamily: 'var(--ov-ff-display)', fontWeight: 800, fontSize: 'clamp(28px, 3.2vw, 42px)', lineHeight: 1.1, letterSpacing: '-0.02em', color: '#0D1F4E', margin: '0 0 18px' },
  p: { fontFamily: 'var(--ov-ff-sans)', fontSize: 16, lineHeight: 1.65, color: 'rgba(242,252,255,.85)', margin: '0 0 14px', maxWidth: '62ch' },
  pDark: { fontFamily: 'var(--ov-ff-sans)', fontSize: 16, lineHeight: 1.65, color: '#374151', margin: '0 0 14px', maxWidth: '72ch' },
  btn: { display: 'inline-flex', alignItems: 'center', gap: 10, background: '#70BABF', color: '#001F54', borderRadius: 200, padding: '14px 26px', fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 15, textDecoration: 'none', whiteSpace: 'nowrap' },
  card: { background: '#fff', border: '1px solid rgba(13,31,78,.12)', borderRadius: 12, padding: '20px 24px', fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 15, color: '#0D1F4E', textDecoration: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, marginBottom: 12 },
}

function Btn({ href, children }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" style={S.btn}>{children}</a>
}

function Route({ route, label }) {
  return (
    <button type="button" onClick={() => { window.location.hash = route; window.scrollTo({ top: 0, behavior: 'instant' }) }} style={{ ...S.card, width: '100%', textAlign: 'left', cursor: 'pointer' }}>
      <span>{label}</span><span aria-hidden="true" style={{ color: '#2494C1' }}>→</span>
    </button>
  )
}

export default function MsciWorldPage() {
  const about = DATA.sections[1]
  const strategy = DATA.sections[3]
  const riders = DATA.sections[4]
  const terms = DATA.sections[5]
  const settlement = DATA.sections[6]
  const brochure = DATA.sections[7]
  const sideLinks = ['Contract Features', 'Crediting Strategies', 'Riders', 'Terms', 'Settlement']

  return (
    <main>
      <PageHero
        image={DATA.hero.image ? import.meta.env.BASE_URL + DATA.hero.image.replace(/^\//, '') : undefined}
        title={DATA.hero.title}
        subtitle={DATA.hero.lead}
        padding="40px 0 0"
      />

      <section style={S.navy}>
        <div className="ov-container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 40, flexWrap: 'wrap' }}>
          <div style={{ maxWidth: 640 }}>
            <div style={S.eyebrow}>{about.eyebrow}</div>
            <h2 style={S.h2}>MSCI World <span style={{ color: '#70BABF' }}>FIA Crediting Strategy.</span></h2>
            <p style={S.p}>{paras(1)[0]}</p>
          </div>
          <Btn href={SALESFORCE_PDF}>Download PDF ↓</Btn>
        </div>
      </section>

      <section style={S.white}>
        <div className="ov-container msci-split">
          <nav style={{ borderLeft: '3px solid rgba(13,31,78,.12)', paddingLeft: 16 }}>
            {sideLinks.map((l, i) => (
              <div key={l} style={{ fontFamily: 'var(--ov-ff-sans)', fontWeight: i === 0 ? 600 : 400, fontSize: 15, color: i === 0 ? '#0D1F4E' : '#6B7280', padding: '10px 0' }}>{l}</div>
            ))}
          </nav>
          <div>
            <div style={S.eyebrow}>Specifications</div>
            <h2 style={S.h2Dark}>Contract features of the Fixed Indexed Annuity</h2>
            <div style={{ border: '1px solid rgba(13,31,78,.12)', borderRadius: 12, overflow: 'hidden', marginBottom: 56 }}>
              {SPEC_ROWS.map(([k, v], i) => (
                <div key={k} className="msci-spec-row" style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 24, padding: '18px 24px', borderTop: i === 0 ? 'none' : '1px solid rgba(13,31,78,.08)', fontFamily: 'var(--ov-ff-sans)' }}>
                  <div style={{ fontWeight: 600, fontSize: 15, color: '#0D1F4E' }}>{k}</div>
                  <div style={{ fontSize: 15, lineHeight: 1.6, color: '#374151' }}>{v}</div>
                </div>
              ))}
            </div>

            <div id="msci-crediting-strategies" style={{ marginBottom: 56 }}>
              <h2 style={S.h2Dark}>{strategy.heading}</h2>
              <p style={S.pDark}>{paras(3)[0]}</p>
              <a href={SALESFORCE_PDF} target="_blank" rel="noopener noreferrer" style={S.card}>
                <span>MSCI World Annual Point to Point with Cap Rate</span><span aria-hidden="true" style={{ color: '#2494C1' }}>→</span>
              </a>
            </div>

            <div id="msci-riders" style={{ marginBottom: 56 }}>
              <h2 style={S.h2Dark}>{riders.heading}</h2>
              {paras(4).map((t, i) => <p key={i} style={S.pDark}>{t}</p>)}
            </div>

            <div id="msci-terms" style={{ marginBottom: 56 }}>
              <h2 style={S.h2Dark}>{terms.heading}</h2>
              {paras(5).map((t, i) => <p key={i} style={S.pDark}>{t}</p>)}
            </div>

            <div id="msci-settlement">
              <h2 style={S.h2Dark}>{settlement.heading}</h2>
              {paras(6).map((t, i) => <p key={i} style={S.pDark}>{t}</p>)}
            </div>
          </div>
        </div>
      </section>

      <section style={S.navy}>
        <div className="ov-container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 40, flexWrap: 'wrap' }}>
          <div style={{ maxWidth: 640 }}>
            <div style={S.eyebrow}>{brochure.eyebrow}</div>
            <h2 style={S.h2}>Download our <span style={{ color: '#70BABF' }}>Client Brochure.</span></h2>
            <p style={S.p}>{paras(7)[0]}</p>
          </div>
          <Btn href={SALESFORCE_BROCHURE}>Download ↓</Btn>
        </div>
      </section>

      <section style={S.tint}>
        <div className="ov-container">
          <div style={S.eyebrow}>Explore more</div>
          <h2 style={S.h2Dark}>Other Oceanview strategies</h2>
          <div className="msci-products">
            {PRODUCTS.map((p) => <Route key={p.route} route={p.route} label={p.label} />)}
          </div>
        </div>
      </section>
    </main>
  )
}
