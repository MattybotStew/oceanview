// MsciWorldPage.jsx — MSCI World FIA crediting strategy, laid out to match local WP.
// Copy is taken from local (see src/data/localPages/products-msci-world-fixed-indexed-annuity.json);
// interactive 5-tab detail block + related-products photo carousel match local /products/msci-world-fixed-indexed-annuity/.
import { useState, useEffect } from 'react'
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
  { label: 'Harbourview (MYGA)', route: 'harbourview-myga', img: 'assets/local/msci-world/Box1-Image.jpg' },
  { label: 'Sky Harbourview (MYGA)', route: 'sky-harbourview-myga', img: 'assets/local/msci-world/Box2-Image.jpg' },
  { label: 'Harbourview (FIA)', route: 'harbourview-fia', img: 'assets/local/msci-world/Box1-Image.jpg' },
  { label: 'S&P 500 Crediting Strategy (FIA)', route: 'sp500-strategy', img: 'assets/local/msci-world/Box2-Image.jpg' },
  { label: 'Nasdaq-100 Crediting Strategy (FIA)', route: 'nasdaq-strategy', img: 'assets/local/msci-world/Box1-Image.jpg' },
  { label: 'Russell 2000 Crediting Strategy (FIA)', route: 'russell-strategy', img: 'assets/local/msci-world/Box2-Image.jpg' },
]

// Paragraphs for a section, dropping the short sidebar labels that local renders as navigation.
const paras = (i) => DATA.sections[i].items.filter((it) => it.type === 'p' && it.t.length > 40).map((it) => it.t)

const S = {
  ctaCard: {
    background: '#001F54',
    borderRadius: 16,
    padding: 'clamp(36px,4vw,56px) clamp(28px,5vw,72px)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 40,
    flexWrap: 'wrap',
  },
  eyebrowLight: { fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 10, lineHeight: '16px', letterSpacing: '1.4px', textTransform: 'uppercase', color: '#70BABF', margin: '0 0 12px' },
  eyebrowTeal: { fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 10, lineHeight: '16px', letterSpacing: '1.4px', textTransform: 'uppercase', color: '#2494C1', margin: '0 0 12px' },
  ctaH2: { fontFamily: 'var(--ov-ff-display)', fontWeight: 400, fontSize: 'clamp(30px, 3vw, 43.2px)', lineHeight: 1.1, letterSpacing: '-0.025em', color: '#F2FCFF', margin: '0 0 12px' },
  ctaBody: { fontFamily: 'var(--ov-ff-sans)', fontSize: 15, lineHeight: '24px', color: 'rgba(242,252,255,0.62)', margin: 0, maxWidth: 458 },
  panelH2: { fontFamily: 'var(--ov-ff-display)', fontWeight: 400, fontSize: 'clamp(22px, 2.4vw, 32px)', lineHeight: 1.15, letterSpacing: '-0.02em', color: '#0D1F4E', margin: '0 0 24px' },
  pPanel: { fontFamily: 'var(--ov-ff-sans)', fontSize: 14, lineHeight: '23.8px', color: '#4A5568', margin: '0 0 14px', maxWidth: '72ch' },
  pStrat: { fontFamily: 'var(--ov-ff-sans)', fontSize: 15, lineHeight: '25.5px', color: '#4A5568', margin: '0 0 20px', maxWidth: '72ch' },
  pFoot: { fontFamily: 'var(--ov-ff-sans)', fontSize: 12, lineHeight: '19.2px', color: '#9CA3AF', margin: '16px 0 0' },
  linkCard: {
    background: '#fff',
    border: '1px solid rgba(13,31,78,.12)',
    borderRadius: 12,
    padding: '18px 22px',
    fontFamily: 'var(--ov-ff-sans)',
    fontWeight: 400,
    fontSize: 18,
    lineHeight: '29px',
    color: '#2B3A4F',
    textDecoration: 'none',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 16,
  },
}

const TABS = ['Contract Features', 'Crediting Strategies', 'Riders', 'Terms', 'Settlement']

export default function MsciWorldPage() {
  const [activeTab, setActiveTab] = useState(0)
  const [slideIdx, setSlideIdx] = useState(0)
  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth < 768 : false)

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const about = DATA.sections[1]
  const strategy = DATA.sections[3]
  const riders = DATA.sections[4]
  const terms = DATA.sections[5]
  const settlement = DATA.sections[6]
  const brochure = DATA.sections[7]

  const visibleCount = isMobile ? 1 : 2
  const visibleSlides = Array.from({ length: visibleCount }, (_, k) => PRODUCTS[(slideIdx + k) % PRODUCTS.length])

  return (
    <main className="msci-world-page">
      <div className="msci-hero-match">
        <PageHero
          image={DATA.hero.image ? import.meta.env.BASE_URL + DATA.hero.image.replace(/^\//, '') : undefined}
          eyebrow="MSCI World FIA Crediting Strategy"
          title={DATA.hero.title}
          titleStyle={{ fontSize: 'clamp(28px, 4vw, 57.6px)', lineHeight: 1.1, letterSpacing: '-0.025em', maxWidth: 640 }}
          subtitle={DATA.hero.lead}
          subtitleStyle={{ maxWidth: 497 }}
          ctaPrimary="Contact Us"
          onPrimary={() => { window.location.hash = 'contact'; window.scrollTo({ top: 0, behavior: 'instant' }) }}
          padding="20px 0 0"
        />
      </div>

      {/* Band 1: About the Index CTA card */}
      <section className="ov-section" style={{ background: '#fff' }}>
        <div className="ov-container">
          <div style={S.ctaCard}>
            <div>
              <div style={S.eyebrowLight}>{about.eyebrow}</div>
              <h2 style={S.ctaH2}>MSCI World <span style={{ color: '#70BABF' }}>FIA Crediting Strategy.</span></h2>
              <p style={S.ctaBody}>{paras(1)[0]}</p>
            </div>
            <a href={SALESFORCE_PDF} target="_blank" rel="noopener noreferrer" className="ov-btn ov-btn--mint ov-btn--lg">
              Download PDF
            </a>
          </div>
        </div>
      </section>

      {/* Band 2: Interactive 5-tab specification block */}
      <section className="ov-section" style={{ background: '#fff', paddingTop: 16 }}>
        <div className="ov-container msci-split">
          <nav className="msci-tab-nav" aria-label="Product details" style={{ borderLeft: '2px solid rgba(13,31,78,.10)', paddingLeft: 16, display: 'flex', flexDirection: 'column' }}>
            {TABS.map((label, i) => {
              const active = i === activeTab
              return (
                <a
                  key={label}
                  href={`#msci-tab-${i}`}
                  onClick={(e) => { e.preventDefault(); setActiveTab(i) }}
                  aria-current={active ? 'page' : undefined}
                  style={{
                    fontFamily: 'var(--ov-ff-sans)',
                    fontWeight: active ? 600 : 400,
                    fontSize: 13,
                    lineHeight: '18.2px',
                    color: active ? '#0D1F4E' : '#6B7280',
                    padding: '11px 0',
                    textDecoration: 'none',
                    borderLeft: active ? '2px solid #2494C1' : '2px solid transparent',
                    marginLeft: -18,
                    paddingLeft: 16,
                  }}
                >
                  {label}
                </a>
              )
            })}
          </nav>

          <div>
            {activeTab === 0 && (
              <div>
                <div style={S.eyebrowTeal}>Specifications</div>
                <h2 style={S.panelH2}>Contract features of the Fixed Indexed Annuity</h2>
                <div style={{ border: '1px solid rgba(13,31,78,.12)', borderRadius: 12, overflow: 'hidden' }}>
                  {SPEC_ROWS.map(([k, v], i) => (
                    <div key={k} className="msci-spec-row" style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 24, padding: '18px 24px', borderTop: i === 0 ? 'none' : '1px solid rgba(13,31,78,.08)', fontFamily: 'var(--ov-ff-sans)' }}>
                      <div style={{ fontWeight: 600, fontSize: 15, color: '#0D1F4E' }}>{k}</div>
                      <div style={{ fontSize: 15, lineHeight: 1.6, color: '#374151' }}>{v}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 1 && (
              <div>
                <div style={S.eyebrowTeal}>Growth Approach</div>
                <h2 style={S.panelH2}>{strategy.heading}</h2>
                <p style={S.pStrat}>{paras(3)[0]}</p>
                <a href={SALESFORCE_PDF} target="_blank" rel="noopener noreferrer" style={S.linkCard}>
                  <span>MSCI World Annual Point to Point with Cap Rate</span>
                  <span aria-hidden="true" style={{ color: '#2494C1' }}>→</span>
                </a>
              </div>
            )}

            {activeTab === 2 && (
              <div>
                <div style={S.eyebrowTeal}>Included Riders</div>
                <h2 style={S.panelH2}>{riders.heading}</h2>
                {paras(4).map((t, i) => <p key={i} style={S.pPanel}>{t}</p>)}
              </div>
            )}

            {activeTab === 3 && (
              <div>
                <div style={S.eyebrowTeal}>Contract Terms</div>
                <h2 style={S.panelH2}>{terms.heading}</h2>
                {paras(5).map((t, i) => (
                  <p key={i} style={t.startsWith('*') ? S.pFoot : S.pPanel}>{t}</p>
                ))}
              </div>
            )}

            {activeTab === 4 && (
              <div>
                <div style={S.eyebrowTeal}>Income Options</div>
                <h2 style={S.panelH2}>{settlement.heading}</h2>
                {paras(6).map((t, i) => <p key={i} style={S.pPanel}>{t}</p>)}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Band 3: Download our Client Brochure CTA card */}
      <section className="ov-section" style={{ background: '#fff' }}>
        <div className="ov-container">
          <div style={S.ctaCard}>
            <div>
              <div style={S.eyebrowLight}>{brochure.eyebrow}</div>
              <h2 style={S.ctaH2}>Download our <span style={{ color: '#70BABF' }}>Client Brochure.</span></h2>
              <p style={S.ctaBody}>{paras(7)[0]}</p>
            </div>
            <a href={SALESFORCE_BROCHURE} target="_blank" rel="noopener noreferrer" className="ov-btn ov-btn--mint ov-btn--lg">
              Download
            </a>
          </div>
        </div>
      </section>

      {/* Band 4: Related products photo carousel (matches local WP 2-up desktop / 1-up mobile + 6 dots) */}
      <section className="ov-section" style={{ background: '#fff', paddingTop: 16 }}>
        <div className="ov-container">
          <div className="msci-carousel-grid" style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)', gap: 24 }}>
            {visibleSlides.map((p) => (
              <a
                key={p.route}
                href={`#${p.route}`}
                onClick={(e) => {
                  e.preventDefault()
                  window.location.hash = p.route
                  window.scrollTo({ top: 0, behavior: 'instant' })
                }}
                className="msci-carousel-card"
                style={{
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 20,
                  height: isMobile ? 309 : 319,
                  borderRadius: 16,
                  overflow: 'hidden',
                  padding: '28px 32px',
                  backgroundImage: `linear-gradient(90deg, rgba(0,31,84,0.35) 0%, rgba(0,31,84,0.86) 65%), url(${p.img})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  textDecoration: 'none',
                  boxSizing: 'border-box',
                }}
              >
                <img
                  src={p.img}
                  alt={p.label}
                  loading="lazy"
                  style={{ width: isMobile ? 145 : '52%', height: isMobile ? 65 : 153, objectFit: 'cover', borderRadius: 10, flexShrink: 0, boxShadow: '0 8px 24px rgba(0,0,0,0.25)' }}
                />
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'flex-start', flex: 1, minWidth: 0 }}>
                  <h3 className="msci-carousel-h3" style={{ fontFamily: 'var(--ov-ff-display)', fontWeight: 400, fontSize: 28, lineHeight: '34px', letterSpacing: '-0.7px', color: '#FFFFFF', margin: 0 }}>
                    {p.label}
                  </h3>
                  <span
                    aria-hidden="true"
                    style={{
                      display: 'inline-block',
                      width: 37,
                      height: 37,
                      backgroundImage: 'url(assets/local/msci-world/arrow-right-blue.svg)',
                      backgroundSize: 'contain',
                      backgroundRepeat: 'no-repeat',
                    }}
                  />
                </div>
              </a>
            ))}
          </div>

          {/* Pagination dots 1–6 */}
          <ul style={{ listStyle: 'none', padding: 0, margin: '12px 0 0', display: 'flex', justifyContent: 'center', gap: isMobile ? 0 : 14 }}>
            {PRODUCTS.map((p, i) => (
              <li key={p.route}>
                <button
                  type="button"
                  onClick={() => setSlideIdx(i)}
                  aria-label={`View slide ${i + 1}: ${p.label}`}
                  aria-current={slideIdx === i ? 'true' : undefined}
                  style={{
                    width: isMobile ? 44 : 11,
                    height: isMobile ? 44 : 11,
                    minHeight: isMobile ? 44 : 11,
                    minWidth: isMobile ? 44 : 11,
                    padding: 0,
                    border: 0,
                    background: 'transparent',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      width: 11,
                      height: 11,
                      borderRadius: '50%',
                      background: slideIdx === i ? '#0D1F4E' : 'rgba(13,31,78,0.25)',
                      display: 'block',
                    }}
                  />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}
