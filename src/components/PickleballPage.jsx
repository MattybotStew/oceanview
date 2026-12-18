// PickleballPage.jsx — USA Pickleball sponsorship landing, template matched to
// local /pickleball/ (hero, what-is, why-consider, product split, closing CTA).
import PageHero from './PageHero.jsx'
import { Eyebrow } from './common.jsx'
import { PillMint } from './Buttons.jsx'

const S = {
  h2: { fontFamily: 'var(--ov-ff-display)', fontWeight: 400, fontSize: 'clamp(28px,3.2vw,44px)', color: '#0D1F4E', letterSpacing: '-0.025em', lineHeight: 1.12, margin: '0 0 16px' },
  h3: { fontFamily: 'var(--ov-ff-display)', fontWeight: 400, fontSize: 'clamp(24px,2.4vw,32px)', color: '#0D1F4E', letterSpacing: '-0.02em', lineHeight: 1.18, margin: '0 0 16px' },
  body: { fontFamily: 'var(--ov-ff-sans)', fontSize: 16, color: '#4A5568', lineHeight: 1.75, margin: '0 0 16px' },
  item: { fontFamily: 'var(--ov-ff-sans)', fontSize: 15, color: '#4A5568', lineHeight: 1.6, margin: 0 },
  img: { width: '100%', height: '100%', objectFit: 'cover', display: 'block', borderRadius: 16 },
  split: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'center' },
  check: { width: 18, height: 18, flexShrink: 0, marginTop: 3 },
}

function Check() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" style={S.check} aria-hidden="true">
      <circle cx="9" cy="9" r="8" stroke="#71BABF" strokeWidth="1.4" />
      <path d="M5.6 9.2l2.2 2.2 4.6-5" stroke="#2494C1" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function PickleballPage() {
  return (
    <main style={{ background: '#fff' }}>
      <PageHero
        image="assets/local/pickleball/hero-pickeball.jpg"
        eyebrow="Proud Sponsor of USA Pickleball"
        title="Confidence on the court."
        titleAccent="Clarity for what’s ahead."
        subtitle="Oceanview Life and Annuity Company is proud to support USA Pickleball and its growing community of players, fans, and families. Just as pickleball rewards preparation, focus, and consistency, retirement planning can benefit from a clear and steady strategy. Oceanview offers fixed annuity solutions designed to help people protect principal, grow retirement savings tax-deferred, and create more confidence around the future."
        ctaPrimary="Explore Oceanview"
        onPrimary={() => { window.location.hash = 'about' }}
      />

      {/* What is a fixed annuity? */}
      <section className="ov-section" style={{ background: '#fff' }}>
        <div className="ov-container">
          <div style={S.split} className="pk-split">
            <div>
              <Eyebrow compact style={{ marginBottom: 14 }}>Fixed Annuities</Eyebrow>
              <h2 style={S.h2}>What is a fixed annuity?</h2>
              <p style={S.body}>A fixed annuity is a retirement solution issued by an insurance company. It can help you grow retirement savings tax-deferred while providing principal protection and the opportunity for future income.</p>
              <p style={S.body}>For people who want more stability in their retirement strategy, a fixed annuity may help provide a clearer path forward.</p>
              <ul style={{ listStyle: 'none', padding: 0, margin: '8px 0 0', display: 'flex', flexDirection: 'column', gap: 12 }}>
                {[
                  'Principal protection: Fixed annuities are designed to protect your principal from market loss.',
                  'Tax-deferred growth: Your money has the opportunity to grow tax-deferred until withdrawals are taken.',
                  'Retirement income options: Annuities can offer options to help create income during retirement.',
                  'A steady approach: Fixed annuities can help bring more predictability to a broader retirement strategy.',
                ].map(t => (
                  <li key={t} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                    <Check />
                    <p style={S.item}>{t.split(':')[0]}: <strong style={{ color: '#0D1F4E', fontWeight: 600 }}>{t.split(': ').slice(1).join(': ')}</strong></p>
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ aspectRatio: '4 / 5', overflow: 'hidden', borderRadius: 16 }}>
              <img src="assets/local/pickleball/01-Happy-retired-couple-planning-their-financial-future-together.jpg" alt="A retired couple planning their financial future together" loading="lazy" style={S.img} />
            </div>
          </div>
        </div>
      </section>

      {/* Why consider Oceanview? */}
      <section className="ov-section" style={{ background: 'var(--ov-surface-tint)' }}>
        <div className="ov-container">
          <div style={S.split} className="pk-split pk-split--reverse">
            <div style={{ aspectRatio: '4 / 5', overflow: 'hidden', borderRadius: 16 }} className="pk-media">
              <img src="assets/local/pickleball/02-Happy-retired-couple-planning-their-financial-future-together-1.jpg" alt="A family enjoying time together outdoors" loading="lazy" style={S.img} />
            </div>
            <div>
              <Eyebrow compact style={{ marginBottom: 14 }}>Fixed Annuities</Eyebrow>
              <h2 style={S.h2}>Why Consider Oceanview?</h2>
              <p style={S.body}>Oceanview Life and Annuity Company focuses on fixed annuity solutions designed to be clear, competitive, and reliable. We believe retirement planning should be easier to understand, not harder.</p>
              <p style={S.body}>Our approach is built around strength, simplicity, and service, helping financial professionals and their clients make informed decisions with confidence.</p>
              <div style={{ background: 'rgba(112,186,191,.16)', borderRadius: 12, padding: '24px 26px', display: 'flex', flexDirection: 'column', gap: 14 }}>
                {[
                  ['Strong financial foundation', 'Oceanview is rated A by AM Best, reflecting our financial strength and ability to meet ongoing insurance obligations.'],
                  ['Focused annuity expertise', 'We specialize in fixed annuity solutions designed to support retirement planning needs.'],
                  ['Clear and straightforward products', 'We believe in clarity over complexity, with solutions that are easy to understand.'],
                  ['Support for financial professionals', 'Oceanview works with financial professionals who help individuals evaluate whether an annuity may fit their retirement goals.'],
                ].map(([lead, text]) => (
                  <div key={lead}>
                    <p style={{ ...S.item, color: '#0D1F4E', fontWeight: 600, marginBottom: 2 }}>{lead}</p>
                    <p style={S.item}>{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="ov-section" style={{ background: '#fff', textAlign: 'center' }}>
        <div className="ov-container">
          <h2 style={{ ...S.h2, maxWidth: '26ch', margin: '0 auto 12px' }}>Explore fixed annuity solutions from Oceanview</h2>
          <p style={{ ...S.body, maxWidth: '62ch', margin: '0 auto 40px' }}>Oceanview offers fixed annuity products that can help support different retirement planning goals.</p>
          <div style={{ ...S.split, textAlign: 'left', gap: 40 }} className="pk-split">
            <div>
              <Eyebrow compact style={{ marginBottom: 12 }}>Fixed Annuities</Eyebrow>
              <h3 style={S.h3}>Multi-Year Guaranteed Annuities</h3>
              <p style={S.body}>For individuals looking for a guaranteed interest rate over a set period of time, a MYGA can provide predictable, tax-deferred growth.</p>
            </div>
            <div>
              <Eyebrow compact style={{ marginBottom: 12 }}>FIA</Eyebrow>
              <h3 style={S.h3}>Fixed Indexed Annuities</h3>
              <p style={S.body}>For individuals looking for principal protection with interest-crediting potential tied in part to the performance of a market index, a fixed indexed annuity may offer another way to plan for the future.</p>
            </div>
          </div>
          <div style={{ marginTop: 40 }}>
            <PillMint onClick={() => { window.location.hash = 'products' }}>Learn More About Oceanview Products</PillMint>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section style={{ background: '#fff', padding: '0 0 80px' }}>
        <div className="ov-container">
          <div style={{ background: 'var(--ov-surface-tint)', borderRadius: 16, padding: 'clamp(40px,5vw,72px) 24px', textAlign: 'center' }}>
            <h2 style={{ ...S.h2, maxWidth: '22ch', margin: '0 auto 16px' }}>Ready to think about your retirement game plan?</h2>
            <p style={{ ...S.body, maxWidth: '58ch', margin: '0 auto 28px' }}>Whether retirement is near or further down the road, Oceanview can help you learn more about fixed annuity solutions designed for clarity, stability, and confidence.</p>
            <PillMint onClick={() => { window.location.hash = 'contact' }}>Talk to a Financial Professional</PillMint>
          </div>
        </div>
      </section>
    </main>
  )
}
