import { Fragment } from 'react'
import { PillMint, PillGhost } from './Buttons.jsx'
import {
  BarChart2,
  Briefcase,
  Clock,
  DollarSign,
  Download,
  Gift,
  Percent,
  ShieldCheck,
  TrendingDown,
} from 'lucide-react'
const Icons = { BarChart2, Briefcase, Clock, DollarSign, Download, Gift, Percent, ShieldCheck, TrendingDown }
import CTABanner from './CTABanner.jsx'
import { Eyebrow } from './common.jsx'

// Shared article template for every post page.
// `post.layout` selects one of two layouts:
//   'series' — Retirement Risk Series and Life Events Series (hero, three sections, CTA)
//   'post'   — blog articles (back link, header, content blocks, sticky sidebar, CTA)
// Each post passes its copy in `post`; styles are identical for every post of the same layout.

const S = {
  h2: { fontFamily: 'var(--ov-ff-display)', fontWeight: 400, fontSize: 'clamp(28px,3vw,43.2px)', color: '#0D1F4E', letterSpacing: '-0.025em', lineHeight: 1.1, margin: 0 },
  h2Light: { fontFamily: 'var(--ov-ff-display)', fontWeight: 400, fontSize: 'clamp(28px,3vw,43.2px)', color: '#F2FCFF', letterSpacing: '-0.025em', lineHeight: 1.1, margin: 0 },
  accent: { fontStyle: 'normal', color: '#70BABF' },
  accentLight: { fontStyle: 'normal', color: '#2494C1' },
  body: { fontFamily: 'var(--ov-ff-sans)', fontSize: 15, color: '#4A5568', lineHeight: 1.7, margin: 0 },
  bodyDark: { fontFamily: 'var(--ov-ff-sans)', fontSize: 15, color: 'rgba(242,252,255,.65)', lineHeight: 1.7, margin: 0 },
  iconTile: { width: 44, height: 44, borderRadius: 10, background: 'rgba(36,148,193,.12)', border: '1px solid rgba(36,148,193,.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  cardTeal: { background: 'rgba(112,186,191,0.2)', borderRadius: 14, border: '1px solid rgba(112,186,191,.25)', padding: '28px 32px' },
  cardDark: { background: 'rgba(255,255,255,.05)', borderRadius: 16, border: '1px solid rgba(255,255,255,.08)', padding: '28px 32px' },
  h3: { fontFamily: 'var(--ov-ff-display)', fontWeight: 400, fontSize: 19, color: '#0D1F4E', letterSpacing: '-0.01em', lineHeight: 1.3, margin: 0 },
  h3Dark: { fontFamily: 'var(--ov-ff-display)', fontWeight: 400, fontSize: 19, color: '#F2FCFF', letterSpacing: '-0.01em', lineHeight: 1.3, margin: 0 },
}

// Blog-layout styles. Copied from the original blog article components, key order included.
const P = {
  eyebrowRow:  { display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 },
  eyebrowLine: { width: 18, height: 1, background: '#2494C1', flexShrink: 0 },
  eyebrow:     { fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 10, letterSpacing: '1.4px', textTransform: 'uppercase', color: '#2494C1' },
  h1:          { fontFamily: 'var(--ov-ff-display)', fontWeight: 800, fontSize: 'clamp(34px,4vw,46px)', color: '#233D7C', letterSpacing: '-0.02em', lineHeight: 1.15, margin: 0 },
  date:        { fontFamily: 'var(--ov-ff-sans)', fontSize: 13, color: '#6B7280', margin: 0 },
  body:        { fontFamily: 'var(--ov-ff-sans)', fontSize: 15, lineHeight: 1.7, color: '#4A5568', margin: 0 },
  bodyBold:    { fontFamily: 'var(--ov-ff-sans)', fontWeight: 700, fontSize: 15, lineHeight: 1.7, color: '#4A5568', margin: 0 },
  h3:          { fontFamily: 'var(--ov-ff-display)', fontWeight: 400, fontSize: 'clamp(22px,2.4vw,26px)', color: '#233D7C', letterSpacing: '-0.01em', lineHeight: 1.25, margin: 0 },
  h3Qa:        { fontFamily: 'var(--ov-ff-display)', fontWeight: 400, fontSize: 'clamp(22px,2.4vw,26px)', color: '#233D7C', letterSpacing: '-0.01em', lineHeight: 1.25, margin: '0 0 8px' },
  ul:          { fontFamily: 'var(--ov-ff-sans)', fontSize: 15, lineHeight: 1.7, color: '#4A5568', margin: 0, paddingLeft: 22 },
  quote:       { fontFamily: 'var(--ov-ff-display)', fontSize: 17, fontStyle: 'italic', color: '#1A3070', lineHeight: 1.55, margin: '0 0 12px' },
}

// Download row, in the two forms the blog posts use.
//   static: no action wired (BlogArticlePage); open: opens href in a new tab (protection articles).
function DownloadRow({ title, sub, href, mode }) {
  const rowStyle = { display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, padding: '20px 24px', background: '#fff', border: '1px solid rgba(13,31,78,.09)', borderRadius: 10 }
  const titleEl = (
    <div>
      <div style={{ fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 14, color: '#0D1F4E', marginBottom: 3 }}>{title}</div>
      {sub && <div style={{ fontFamily: 'var(--ov-ff-sans)', fontSize: 12, color: '#6B7280' }}>{sub}</div>}
    </div>
  )
  if (mode === 'static') {
    return (
      <div style={rowStyle}>
        {titleEl}
        <button style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'none', border: '1.5px solid rgba(36,148,193,.3)', borderRadius: 8, padding: '8px 16px', fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 13, color: '#2494C1', cursor: 'pointer', whiteSpace: 'nowrap', transition: 'border-color .15s, background .15s' }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(36,148,193,.06)'; e.currentTarget.style.borderColor = '#2494C1' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.borderColor = 'rgba(36,148,193,.3)' }}
        >
          <Icons.Download size={13} strokeWidth={2} />
          Download PDF
        </button>
      </div>
    )
  }
  return (
    <div style={rowStyle}>
      {titleEl}
      <button
        type="button"
        onClick={() => window.open(href, '_blank', 'noopener,noreferrer')}
        style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'none', border: '1.5px solid rgba(36,148,193,.3)', borderRadius: 8, padding: '8px 16px', fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 13, color: '#2494C1', cursor: 'pointer', whiteSpace: 'nowrap' }}
      >
        <Icons.Download size={13} strokeWidth={2} />
        Download PDF
      </button>
    </div>
  )
}

function FeatureList({ features, dark }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {features.map((f, i) => (
        <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', padding: '10px 0', borderTop: i > 0 ? `1px solid ${dark ? 'rgba(255,255,255,.08)' : 'rgba(36,148,193,.12)'}` : 'none' }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0, marginTop: 2 }}>
            <circle cx="7" cy="7" r="6.5" stroke={dark ? '#70BABF' : '#2494C1'} strokeOpacity={dark ? '0.5' : '0.3'} />
            <path d="M4.5 7L6.5 9L9.5 5" stroke={dark ? '#70BABF' : '#2494C1'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span style={{ fontFamily: 'var(--ov-ff-sans)', fontSize: 14, lineHeight: 1.6, color: dark ? 'rgba(242,252,255,.72)' : '#4A5568' }}>{f}</span>
        </div>
      ))}
    </div>
  )
}

function Heading({ parts, style, accentStyle }) {
  return (
    <>
      {parts.before} <em style={accentStyle}>{parts.accent}</em>{parts.after ? ` ${parts.after}` : ''}
    </>
  )
}

function SeriesLayout({ post }) {
  const Icon = Icons[post.icon]
  return (
    <main>
      {/* Hero */}
      <section style={{ background: '#fff', padding: '80px 0 64px', textAlign: 'center' }}>
        <div className="ov-container">
          <button
            type="button"
            onClick={() => { window.location.hash = post.hash; }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'none', border: 0, padding: 0, marginBottom: 20, fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 13, color: 'var(--ov-navy-600)', cursor: 'pointer' }}
          >
            ← {post.backLabel}
          </button>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 20 }}>
            <div style={{ width: 18, height: 1, background: '#2494C1', flexShrink: 0 }} />
            <span style={{ fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 10, letterSpacing: '1.4px', textTransform: 'uppercase', color: '#2494C1' }}>{post.series}</span>
          </div>
          <h1 style={{ fontFamily: 'var(--ov-ff-display)', fontWeight: 800, fontSize: 'clamp(34px,4.5vw,57.6px)', letterSpacing: '-0.025em', lineHeight: 1.08, color: '#0D1F4E', margin: '0 auto 24px', maxWidth: '22ch' }}>
            {post.title}
          </h1>
          <p style={{ fontFamily: 'var(--ov-ff-sans)', fontSize: 'clamp(15px,1.4vw,17px)', lineHeight: 1.65, color: '#4A5568', margin: '0 auto', maxWidth: '54ch' }}>
            {post.intro}
          </p>
        </div>
      </section>

      {/* Section 1 */}
      <section style={{ background: '#fff' }} className="ov-section">
        <div className="ov-container">
          <div style={{ display: 'flex', gap: 64, alignItems: 'flex-start', flexWrap: 'wrap' }} className="ov-split-row">
            <div style={{ flex: '1 1 300px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div style={S.iconTile}>
                {Icon && <Icon size={20} color="#2494C1" strokeWidth={1.75} />}
              </div>
              <Eyebrow>{post.s1.eyebrow}</Eyebrow>
              <h2 style={S.h2}>
                <Heading parts={post.s1.heading} accentStyle={S.accentLight} />
              </h2>
              {post.s1.body.map((p, i) => (
                <p key={i} style={S.body}>{p}</p>
              ))}
            </div>
            <div style={{ flex: '1 1 300px', minWidth: 0 }}>
              <div style={S.cardTeal}>
                <h3 style={S.h3}>{post.s1.factsTitle}</h3>
                <div style={{ marginTop: 16 }}>
                  <FeatureList features={post.s1.facts} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 */}
      <section style={{ background: 'var(--ov-navy-1000)' }} className="ov-section">
        <div className="ov-container">
          <div style={{ marginBottom: 48 }}>
            <Eyebrow light>{post.s2.eyebrow}</Eyebrow>
            <h2 style={{ ...S.h2Light, marginBottom: 14 }}>
              <Heading parts={post.s2.heading} accentStyle={S.accent} />
            </h2>
            <p style={{ ...S.bodyDark, maxWidth: '58ch' }}>
              {post.s2.intro}
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 24 }} className="ov-risk-grid">
            {post.s2.cards.map((c, i) => (
              <div key={i} style={S.cardDark}>
                <h3 style={S.h3Dark}>{c.title}</h3>
                <p style={{ ...S.bodyDark, fontSize: 14, marginTop: 14 }}>
                  {c.body}
                </p>
                <FeatureList dark features={c.items} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3 */}
      <section style={{ background: '#fff' }} className="ov-section">
        <div className="ov-container">
          <div style={{ display: 'flex', gap: 64, alignItems: 'center', flexWrap: 'wrap' }} className="ov-split-row">
            <div style={{ flex: '1 1 280px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div>
                <Eyebrow>{post.s3.eyebrow}</Eyebrow>
                <h2 style={{ ...S.h2, marginBottom: 14 }}>
                  <Heading parts={post.s3.heading} accentStyle={{ fontStyle: 'normal', color: '#2494C1' }} />
                </h2>
              </div>
              <p style={S.body}>
                {post.s3.body}
              </p>
              <FeatureList features={post.s3.items} />
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', paddingTop: 8 }}>
                <PillMint onClick={() => { window.location.hash = post.s3.pillAHash }}>{post.s3.pillA}</PillMint>
                <PillGhost onClick={() => { window.location.hash = post.s3.pillBHash }}>{post.s3.pillB}</PillGhost>
              </div>
            </div>
            <div style={{ flex: '1 1 280px', minWidth: 0 }}>
              <div style={{ aspectRatio: '4 / 3', borderRadius: 20, overflow: 'hidden' }}>
                <img src={post.s3.img[0]} alt={post.s3.img[1]} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="ov-section" style={{ background: 'var(--ov-surface-tint)' }}>
        <div className="ov-container">
          <CTABanner
            eyebrow={post.cta.eyebrow}
            title={post.cta.title}
            titleAccent={post.cta.titleAccent}
            body={post.cta.body}
            cta="Explore Products"
            headingStyle={{ fontSize: 'clamp(28px,3vw,43.2px)', lineHeight: 1.1 }}
            onClick={() => { window.location.hash = 'products' }}
          />
        </div>
      </section>

      {post.hash === 'life-events' && (
        <section style={{ background: '#fff', padding: '40px 0 60px' }}>
          <div className="ov-container">
            <p style={{ fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 13, color: '#0D1F4E', margin: '0 0 8px' }}>Important Information</p>
            <p style={{ fontFamily: 'var(--ov-ff-sans)', fontSize: 12.5, lineHeight: 1.65, color: '#6B7280', margin: '0 0 8px', maxWidth: '88ch' }}>
              This material is intended for general educational purposes and is not intended as individualized financial advice. Annuities are issued by Oceanview Life and Annuity Company. Guarantees are subject to the claims-paying ability of the issuing insurance company. Product features and availability may vary by state.
            </p>
            <p style={{ fontFamily: 'var(--ov-ff-sans)', fontSize: 12.5, lineHeight: 1.65, color: '#6B7280', margin: 0 }}>
              Important Disclosures:{' '}
              <a href="#disclaimers" style={{ color: '#2494C1', textDecoration: 'underline' }}>oceanviewlife.com/disclaimers/</a>
            </p>
          </div>
        </section>
      )}
    </main>
  )
}

function renderBlock(b, i) {
  switch (b.type) {
    case 'p': {
      const style = b.variant === 'bold' ? P.bodyBold : b.variant === 'note' ? { ...P.body, fontSize: 13, color: '#6B7280' } : P.body
      return <p key={i} style={style}>{b.text}</p>
    }
    case 'quote':
      return (
        <blockquote key={i} style={{ margin: '8px 0 24px', padding: '4px 0 4px 20px', borderLeft: '3px solid #71BABF' }}>
          <p style={{ ...P.body, fontSize: 17, lineHeight: 1.65, color: '#0D1F4E', margin: 0 }}>{b.text}</p>
          {b.attribution && <footer style={{ ...P.body, fontSize: 13, color: '#6B7280', marginTop: 10 }}>{b.attribution}</footer>}
        </blockquote>
      )
    case 'h3':
      return <h3 key={i} style={P.h3}>{b.text}</h3>
    case 'ul':
      return <ul key={i} style={P.ul}>{b.items.map((t, j) => <li key={j}>{t}</li>)}</ul>
    case 'video':
      return (
        <div key={i} style={{ margin: '8px 0 24px', borderRadius: 16, overflow: 'hidden', background: '#000' }}>
          <video src={b.src} controls muted autoPlay playsInline style={{ width: '100%', display: 'block', aspectRatio: b.aspect || '16 / 9' }} />
        </div>
      )
    case 'image':
      return (
        <div key={i} style={{ aspectRatio: '3/2', borderRadius: 16, overflow: 'hidden' }}>
          <img src={b.src} loading="lazy" alt={b.alt} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        </div>
      )
    case 'download':
      return <DownloadRow key={i} title={b.title} sub={b.sub} href={b.href} mode={b.mode} />
    case 'pills':
      return (
        <div key={i} style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          {b.items.map((p, j) => p.variant === 'ghost'
            ? <PillGhost key={j} onClick={p.onClick}>{p.label}</PillGhost>
            : <PillMint key={j} onClick={p.onClick}>{p.label}</PillMint>)}
        </div>
      )
    case 'qa':
      return (
        <Fragment key={i}>
          {b.items.map((q, j) => (
            <div key={j} style={{ paddingTop: j > 0 ? 8 : 0, borderTop: j > 0 ? '1px solid rgba(13,31,78,.08)' : 'none' }}>
              <h3 style={P.h3Qa}>{q.title}</h3>
              <p style={P.quote}>&ldquo;{q.question}&rdquo;</p>
            </div>
          ))}
        </Fragment>
      )
    default:
      return null
  }
}

function PostLayout({ post }) {
  return (
    <main>
      <section style={{ background: '#fff', padding: 'clamp(72px,9vw,112px) 0 80px' }}>
        <div className="ov-container">
          <div style={{ display: 'flex', gap: 80, alignItems: 'flex-start' }} className="ov-article-layout">

            <article style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 28 }}>
              <div>
                <button
                  type="button"
                  onClick={() => { window.location.hash = post.backHash; }}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'none', border: 0, padding: 0, marginBottom: 20, fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 13, color: 'var(--ov-navy-600)', cursor: 'pointer' }}
                >
                  ← {post.backLabel}
                </button>
                {post.eyebrowRow ? (
                  <div style={P.eyebrowRow}>
                    <div style={P.eyebrowLine} />
                    <span style={P.eyebrow}>{post.eyebrow}</span>
                  </div>
                ) : (
                  <Eyebrow>{post.eyebrow}</Eyebrow>
                )}
                <h1 style={{ ...P.h1, maxWidth: post.titleMaxWidth, marginBottom: 16 }}>{post.title}</h1>
                {post.date && <p style={P.date}>{post.date}</p>}
              </div>

              {post.blocks.map((b, i) => renderBlock(b, i))}
            </article>

            {post.sidebar && <aside className="ov-article-sidebar" style={{ width: 320, flexShrink: 0, position: 'sticky', top: 'calc(var(--ov-header-h, 72px) + 24px)' }}>
              <div style={{ background: 'var(--ov-navy-1000)', borderRadius: 12, padding: '28px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
                <p style={{ fontFamily: 'var(--ov-ff-display)', fontWeight: 400, fontSize: 18, color: '#F2FCFF', letterSpacing: '-0.01em', lineHeight: 1.3, margin: 0 }}>
                  {post.sidebar.text}
                </p>
                <PillMint onClick={post.sidebar.onClick}>{post.sidebar.label}</PillMint>
              </div>
            </aside>}

          </div>
        </div>
      </section>

      {post.cta && <section style={{ background: 'var(--ov-surface-tint)' }} className="ov-section">
        <div className="ov-container">
          <CTABanner
            eyebrow={post.cta.eyebrow}
            title={post.cta.title}
            titleAccent={post.cta.titleAccent}
            body={post.cta.body}
            cta={post.cta.label}
            onClick={post.cta.onClick}
          />
        </div>
      </section>}
    </main>
  )
}

export default function ArticleTemplatePage({ post }) {
  return post.layout === 'post' ? <PostLayout post={post} /> : <SeriesLayout post={post} />
}
