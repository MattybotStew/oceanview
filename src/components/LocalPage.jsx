// LocalPage.jsx — renders a designed page ported from the local WordPress site.
// Data comes from src/data/localPages/*.json (generated from oceanview.local).
// Structure and copy only; layout parity with local is a separate pass per page.
import PageHero from './PageHero.jsx'
import { resolveLocalLink } from '../data/localPages/index.js'

const S = {
  section: { padding: '64px 0', background: '#fff' },
  tint: { padding: '64px 0', background: 'var(--ov-surface-tint, #F2FCFF)' },
  h2: { fontFamily: 'var(--ov-ff-display)', fontWeight: 800, fontSize: 'clamp(26px, 3vw, 38px)', lineHeight: 1.15, letterSpacing: '-0.02em', color: '#0D1F4E', margin: '0 0 20px' },
  eyebrow: { fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#2494C1', margin: '28px 0 10px' },
  sub: { fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 17, lineHeight: 1.4, color: '#0D1F4E', margin: '24px 0 8px' },
  p: { fontFamily: 'var(--ov-ff-sans)', fontSize: 16, lineHeight: 1.65, color: '#374151', margin: '0 0 14px', maxWidth: '72ch' },
  li: { fontFamily: 'var(--ov-ff-sans)', fontSize: 16, lineHeight: 1.6, color: '#374151', margin: '0 0 6px' },
  link: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, width: '100%', textAlign: 'left', padding: '16px 20px', margin: '0 0 10px', background: '#fff', border: '1px solid rgba(13,31,78,.12)', borderRadius: 10, fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 15, color: '#0D1F4E', textDecoration: 'none', cursor: 'pointer', maxWidth: '72ch' },
  linkStatic: { display: 'block', padding: '4px 0', fontFamily: 'var(--ov-ff-sans)', fontSize: 15, color: '#374151', maxWidth: '72ch' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16, margin: '0 0 40px' },
  img: { width: '100%', height: 'auto', display: 'block', borderRadius: 10 },
}

function LinkItem({ item }) {
  const r = resolveLocalLink(item.href)
  if (r.kind === 'route') {
    return (
      <button type="button" style={S.link} onClick={() => { window.location.hash = r.hash; window.scrollTo({ top: 0, behavior: 'instant' }) }}>
        <span>{item.t}</span><span aria-hidden="true" style={{ color: '#2494C1' }}>→</span>
      </button>
    )
  }
  if (r.kind === 'external') {
    return (
      <a href={r.href} target="_blank" rel="noopener noreferrer" style={S.link}>
        <span>{item.t}</span><span aria-hidden="true" style={{ color: '#2494C1' }}>↗</span>
      </a>
    )
  }
  return <span style={S.linkStatic}>{item.t}</span>
}

function Item({ item }) {
  switch (item.type) {
    case 'eyebrow': return <div style={S.eyebrow}>{item.t}</div>
    case 'sub': return <h3 style={S.sub}>{item.t}</h3>
    case 'p': return <p style={S.p}>{item.t}</p>
    case 'link': return <LinkItem item={item} />
    case 'list': return (
      <ul style={{ margin: '0 0 16px', paddingLeft: 20, maxWidth: '72ch' }}>
        {item.items.map((t, i) => <li key={i} style={S.li}>{t}</li>)}
      </ul>
    )
    default: return null
  }
}

export default function LocalPage({ data }) {
  const { hero, sections, images } = data
  return (
    <main>
      <PageHero
        image={hero.image ? import.meta.env.BASE_URL + hero.image.replace(/^\//, '') : undefined}
        title={hero.title}
        subtitle={hero.lead || undefined}
        padding="40px 0 0"
      />
      {images && images.length > 0 && (
        <section style={S.section}>
          <div className="ov-container">
            <div style={S.grid}>
              {images.map((src) => <img key={src} src={import.meta.env.BASE_URL + src.replace(/^\//, '')} alt="" loading="lazy" style={S.img} />)}
            </div>
          </div>
        </section>
      )}
      {sections.map((s, si) => (
        <section key={si} style={si % 2 === 0 ? S.section : S.tint}>
          <div className="ov-container">
            {s.eyebrow && <div style={S.eyebrow}>{s.eyebrow}</div>}
            {s.heading && <h2 style={S.h2}>{s.heading}</h2>}
            {s.items.map((item, i) => <Item key={i} item={item} />)}
          </div>
        </section>
      ))}
    </main>
  )
}
