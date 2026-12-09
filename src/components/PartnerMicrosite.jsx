import { useState } from 'react'
import { Eyebrow, assetUrl } from './common.jsx'
import {
  Mail, Phone, Download, ArrowRight, FileText, BarChart2, ShieldCheck, MapPin,
} from 'lucide-react'

/* ─────────────────────────────────────────────────────────────────────────────
   Partner microsite shell — Cetera / LPL refinement round (2026-10-29)

   One configurable shell so both channel pages keep identical chrome, spacing
   and rate-module behaviour. Copy comes from the channel handoffs; rate rows
   stay empty until a channel-approved, effective-dated source is supplied.
   ──────────────────────────────────────────────────────────────────────────── */

const S = {
  h1:      { fontFamily: 'var(--ov-ff-display)', fontWeight: 800, fontSize: 'clamp(30px, 4vw, 52px)', color: '#F2FCFF', lineHeight: 1.08, letterSpacing: '-0.025em', margin: 0 },
  h2:      { fontFamily: 'var(--ov-ff-display)', fontWeight: 400, fontSize: 'clamp(24px, 2.6vw, 36px)', color: 'var(--ov-navy-900)', letterSpacing: '-0.025em', lineHeight: 1.14, margin: 0 },
  h2Light: { fontFamily: 'var(--ov-ff-display)', fontWeight: 400, fontSize: 'clamp(24px, 2.6vw, 36px)', color: '#F2FCFF', letterSpacing: '-0.025em', lineHeight: 1.14, margin: 0 },
  h3:      { fontFamily: 'var(--ov-ff-display)', fontWeight: 400, fontSize: 20, color: 'var(--ov-navy-900)', letterSpacing: '-0.01em', lineHeight: 1.2, margin: 0 },
  body:    { fontFamily: 'var(--ov-ff-sans)', fontSize: 15, color: '#4A5568', lineHeight: 1.68, margin: 0 },
  bodyDark:{ fontFamily: 'var(--ov-ff-sans)', fontSize: 15, color: 'rgba(242,252,255,.68)', lineHeight: 1.68, margin: 0 },
  small:   { fontFamily: 'var(--ov-ff-sans)', fontSize: 13, color: '#4A5568', lineHeight: 1.6, margin: 0 },
  micro:   { fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 11, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--ov-teal-600)' },
  accent:  { fontStyle: 'normal', color: 'var(--ov-teal-300)' },
  accentDark: { fontStyle: 'normal', color: 'var(--ov-teal-600)' },
  card:    { background: '#fff', borderRadius: 14, border: '1px solid rgba(13,31,78,.09)', padding: '22px 22px 20px' },
}

function AnchorButton({ href, children, variant = 'mint', external = true, onClick }) {
  const cls = `ov-btn ov-btn--${variant} ov-btn--sm`
  if (href) {
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        onClick={onClick}
      >
        {children}
      </a>
    )
  }
  return <button type="button" className={cls} onClick={onClick}>{children}</button>
}

function DocRow({ label, title, href, icon: Icon = Download, emphasis = false }) {
  const Tag = href ? 'a' : 'div'
  return (
    <Tag
      {...(href ? { href, target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`pm-doc${emphasis ? ' pm-doc--emphasis' : ''}`}
    >
      <span style={{ display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0 }}>
        <span style={S.micro}>{label}</span>
        <span style={{ fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 14, color: 'var(--ov-navy-900)', lineHeight: 1.35 }}>{title}</span>
      </span>
      <Icon size={16} color="var(--ov-teal-600)" strokeWidth={2} style={{ flexShrink: 0 }} />
    </Tag>
  )
}

/* ── 01 · Local utility bar ────────────────────────────────────────────────── */
function LocalBar({ utility }) {
  return (
    <div className="pm-local">
      <div className="ov-container">
        <div className="pm-local__inner">
          <div className="pm-local__id">
            <span style={{ ...S.micro, color: 'var(--ov-navy-500)' }}>{utility.label}</span>
            <span style={{ ...S.small, fontWeight: 600, color: 'var(--ov-navy-800)' }}>{utility.supportLabel}</span>
          </div>

          <div className="pm-local__contact">
            <a href={`tel:${utility.phone.digits}`} className="pm-local__contact-link">
              <Phone size={14} strokeWidth={2} aria-hidden="true" />
              {utility.phone.display}
            </a>
            {utility.email && (
              <>
                <span aria-hidden="true" className="pm-local__sep">·</span>
                <a href={`mailto:${utility.email}`} className="pm-local__contact-link">
                  <Mail size={14} strokeWidth={2} aria-hidden="true" />
                  {utility.email}
                </a>
              </>
            )}
            {utility.link && (
              <>
                <span aria-hidden="true" className="pm-local__sep">·</span>
                <a
                  href={utility.link.href}
                  className="pm-local__contact-link"
                  {...(utility.link.external !== false ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <MapPin size={14} strokeWidth={2} aria-hidden="true" />
                  {utility.link.label}
                </a>
              </>
            )}
          </div>
        </div>

        <nav aria-label={utility.navAria} className="pm-local__nav">
          {utility.nav.map(item => (
            <a key={item.anchor} href={`#${item.anchor}`} className="pm-local__nav-link">{item.label}</a>
          ))}
        </nav>
      </div>
    </div>
  )
}

/* ── 02 · Compact hero ────────────────────────────────────────────────────── */
function CompactHero({ hero }) {
  return (
    <section className="pm-hero" aria-labelledby="pm-hero-title">
      <div className="ov-container">
        <div className="pm-hero__grid">
          <div className="pm-hero__copy">
            <Eyebrow>{hero.eyebrow}</Eyebrow>
            <h1 id="pm-hero-title" className="pm-hero__title" style={{ ...S.h2, fontSize: undefined, marginTop: 10 }}>
              {hero.title}{' '}
              <em style={{ ...S.accentDark, fontStyle: 'normal' }}>{hero.titleAccent}</em>
            </h1>
            <p className="pm-hero__lede" style={{ ...S.body }}>{hero.subtitle}</p>
            {hero.productsLine && (
              <p className="pm-hero__lede" style={{ ...S.body }}>{hero.productsLine}</p>
            )}

            <div className="pm-cta-row">
              <AnchorButton href={`#${hero.ratesAnchor}`} external={false} variant="mint">{hero.ctaPrimary}</AnchorButton>
              <AnchorButton href={hero.ctaSecondaryHref} variant="ghost">{hero.ctaSecondary}</AnchorButton>
            </div>

            {(hero.contactLine || hero.contactEmail) && (
              <p style={{ ...S.small, color: 'var(--ov-navy-800)' }}>
                {hero.contactLine}{' '}
                {hero.contactEmail && (
                  <a href={`mailto:${hero.contactEmail}`} style={{ color: 'var(--ov-teal-700)', fontWeight: 600 }}>{hero.contactEmail}</a>
                )}
              </p>
            )}
          </div>

          <div className="pm-hero__media">
            <img src={assetUrl(hero.image)} alt={hero.imageAlt} />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── 02b · Compact product launch feature ─────────────────────────────────── */
function LaunchSection({ launch }) {
  return (
    <section className="pm-launch" aria-labelledby="pm-launch-title">
      <div className="ov-container">
        <div className="pm-launch__grid">
          <div>
            <Eyebrow light>{launch.eyebrow}</Eyebrow>
            <h2 id="pm-launch-title" style={{ ...S.h2Light, marginTop: 10 }}>{launch.heading}</h2>
            <p className="pm-launch__tag">{launch.subheadline}</p>
          </div>

          <div className="pm-launch__body">
            <p style={S.bodyDark}>{launch.body}</p>
            {launch.supportingHeading && (
              <p className="pm-launch__pull">{launch.supportingHeading}</p>
            )}
            {launch.cta && (
              <AnchorButton href={launch.cta.href} external={false} variant="mint">
                {launch.cta.label}
              </AnchorButton>
            )}
            {launch.disclosure && <p className="pm-launch__fine">{launch.disclosure}</p>}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── 03 · Current rates ───────────────────────────────────────────────────── */
function RegionToggle({ value, onChange, id }) {
  return (
    <div className="pm-region" role="group" aria-label="Select rate region">
      {['National', 'California'].map(r => (
        <button
          key={r}
          type="button"
          aria-pressed={value === r}
          className={`pm-region__btn${value === r ? ' is-active' : ''}`}
          onClick={() => onChange(r)}
          id={`${id}-${r.toLowerCase()}`}
        >
          {r}
        </button>
      ))}
    </div>
  )
}

function RateGroup({ group }) {
  const [region, setRegion] = useState('National')
  const rows = (group.rows || []).filter(r => !r.state || r.state === region)

  return (
    <article className="pm-rate">
      <span style={S.micro}>{group.type}</span>
      <h3 style={{ ...S.h3, marginTop: 6 }}>{group.product}</h3>
      <p className="pm-rate__core">{group.coreLabel}</p>

      <div className="pm-rate__controls">
        <RegionToggle value={region} onChange={setRegion} id={group.id} />
        {group.band && <span className="pm-rate__chip">{group.band}</span>}
        {group.strategy && <span className="pm-rate__chip">{group.strategy}</span>}
      </div>

      {rows.length > 0 ? (
        <table className="pm-rate__table">
          <caption className="pm-sr-only">{group.product} approved rates — {region}</caption>
          <thead>
            <tr>
              <th scope="col">Term</th>
              <th scope="col">Rate</th>
              {group.hasStrategy && <th scope="col">Strategy</th>}
            </tr>
          </thead>
          <tbody>
            {rows.map(r => (
              <tr key={`${r.term}-${r.rate}-${r.strategy || ''}`}>
                <th scope="row">{r.term}</th>
                <td>{r.rate}</td>
                {group.hasStrategy && <td>{r.strategy || '—'}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="pm-rate__empty">
          <BarChart2 size={18} color="var(--ov-teal-600)" strokeWidth={1.8} aria-hidden="true" />
          <p style={{ ...S.small, margin: 0 }}>{group.emptyNote}</p>
        </div>
      )}

      <p style={S.small} className="pm-rate__qualifier">{group.qualifier}</p>

      <div className="pm-rate__links">
        {group.links.map(l => (
          <a key={l.label} href={l.href} className="pm-rate__link">
            {l.label} <ArrowRight size={14} aria-hidden="true" />
          </a>
        ))}
      </div>

      {group.effective && <p style={{ ...S.small, color: 'var(--ov-grey-500)' }}>{group.effective}</p>}
    </article>
  )
}

function RatesSection({ rates }) {
  return (
    <section id={rates.id} className="ov-section pm-anchor pm-rates">
      <div className="ov-container">
        <div className="pm-head">
          <Eyebrow>{rates.eyebrow}</Eyebrow>
          <h2 style={{ ...S.h2, marginTop: 10 }}>{rates.heading}</h2>
          <p style={{ ...S.body, maxWidth: '68ch' }}>{rates.intro}</p>
        </div>

        <div className="pm-rate-grid">
          {rates.groups.map(g => <RateGroup key={g.id} group={g} />)}
        </div>

        <p className="pm-rates__note">{rates.note}</p>
      </div>
    </section>
  )
}

/* ── 04 · Product stories ─────────────────────────────────────────────────── */
function ProductStory({ product }) {
  return (
    <div
      id={product.anchor || undefined}
      className={`pm-product${product.anchor ? ' pm-anchor' : ''}${product.imageRight ? ' pm-product--reverse' : ''}`}
    >
      <div className="pm-product__media">
        <img src={assetUrl(product.image)} alt={product.imageAlt} loading="lazy" />
      </div>

      <div className="pm-product__copy">
        <span style={{ ...S.micro, color: 'var(--ov-teal-300)' }}>{product.type}</span>
        <h3 style={{ ...S.h2Light, marginTop: 6 }}>{product.name}</h3>
        <p className="pm-product__headline">{product.headline}</p>
        {(product.paragraphs || (product.description ? [product.description] : [])).map((p, i) => (
          <p key={i} style={S.bodyDark}>{p}</p>
        ))}

        {product.support && (
          <div className="pm-product__note">
            <p className="pm-product__note-head">{product.support.heading}</p>
            <p style={S.bodyDark}>{product.support.body}</p>
            {product.support.note && (
              <p className="pm-product__note-pull">{product.support.note}</p>
            )}
          </div>
        )}

        {product.stays && (
          <div className="pm-product__change">
            <div>
              <span style={{ ...S.micro, color: 'var(--ov-teal-300)' }}>What stays the same</span>
              <p style={S.bodyDark}>{product.stays}</p>
            </div>
            <div>
              <span style={{ ...S.micro, color: 'var(--ov-teal-300)' }}>What can change</span>
              <p style={S.bodyDark}>{product.changes}</p>
            </div>
          </div>
        )}

        <p style={{ ...S.small, color: 'rgba(242,252,255,.55)' }}>
          <strong style={{ color: 'rgba(242,252,255,.78)' }}>Consider when:</strong> {product.consider}
        </p>

        <div className="pm-product__links">
          {product.links.map(l => (
            <a key={l.label} href={l.href} className="pm-product__link">{l.label}</a>
          ))}
        </div>
      </div>
    </div>
  )
}

function ProductsSection({ products }) {
  return (
    <section id={products.id} className="ov-section pm-anchor pm-products">
      <div className="ov-container">
        <div className="pm-head pm-head--dark">
          <Eyebrow light>{products.eyebrow}</Eyebrow>
          <h2 style={{ ...S.h2Light, marginTop: 10 }}>{products.heading}</h2>
          {products.intro && <p style={{ ...S.bodyDark, maxWidth: '64ch' }}>{products.intro}</p>}
        </div>

        <div className="pm-products__list">
          {products.items.map(p => <ProductStory key={p.name} product={p} />)}
        </div>
      </div>
    </section>
  )
}

/* ── 05 · Resources + product materials ───────────────────────────────────── */
function ResourcesSection({ resources }) {
  return (
    <section id={resources.id} className="ov-section pm-anchor pm-resources">
      <div className="ov-container">
        <div className="pm-head">
          <Eyebrow>{resources.eyebrow}</Eyebrow>
          <h2 style={{ ...S.h2, marginTop: 10 }}>{resources.heading}</h2>
        </div>

        <div className="pm-featured">
          {resources.featured.map(f => (
            <article key={f.title} className="pm-featured__card">
              <span style={S.micro}>{f.eyebrow}</span>
              <h3 style={{ ...S.h3, marginTop: 8 }}>{f.title}</h3>
              <p style={S.small}>{f.body}</p>
              <a href={f.href} className="pm-inline-link">{f.cta} <ArrowRight size={14} aria-hidden="true" /></a>
            </article>
          ))}
        </div>

        <div className="pm-doc-groups">
          {resources.groups.map(g => (
            <div key={g.heading} className="pm-doc-group">
              <div className="pm-doc-group__head">
                <FileText size={17} color="var(--ov-teal-600)" strokeWidth={1.8} aria-hidden="true" />
                <h3 style={{ ...S.micro, color: 'var(--ov-navy-900)', margin: 0, fontSize: 11 }}>{g.heading}</h3>
              </div>
              <div className="pm-doc-group__list">
                {g.items.map(item => (
                  <DocRow key={item.title} {...item} emphasis={item.emphasis} />
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="pm-resources__note">{resources.note}</p>
      </div>
    </section>
  )
}

/* ── 06 · Financial strength ──────────────────────────────────────────────── */
function StrengthSection({ strength }) {
  return (
    <section id={strength.id} className="ov-section pm-anchor pm-strength">
      <div className="ov-container">
        <div className="pm-strength__grid">
          <div>
            <Eyebrow>{strength.eyebrow}</Eyebrow>
            <h2 style={{ ...S.h2, marginTop: 10 }}>{strength.heading}</h2>
            <p style={{ ...S.body, maxWidth: '58ch' }}>{strength.body}</p>
            <p style={{ ...S.small, marginTop: 16, maxWidth: '64ch' }}>{strength.note}</p>
            <a href={strength.href} className="pm-inline-link" style={{ marginTop: 18 }}>
              {strength.cta} <ArrowRight size={14} aria-hidden="true" />
            </a>
          </div>

          <div className="pm-strength__proof">
            <div className="pm-strength__rating">
              <span className="pm-strength__value">{strength.rating.value}</span>
              <span style={{ ...S.small, fontWeight: 600, color: 'var(--ov-navy-900)' }}>{strength.rating.label}</span>
            </div>
            <dl className="pm-strength__facts">
              <div><dt>Outlook</dt><dd>{strength.rating.outlook}</dd></div>
              <div><dt>Rating as of</dt><dd>{strength.rating.date}</dd></div>
              <div><dt>Category</dt><dd>{strength.rating.rank}</dd></div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── 07 · Support panels ──────────────────────────────────────────────────── */
function SupportSection({ support }) {
  return (
    <section id={support.id} className="ov-section pm-anchor pm-support">
      <div className="ov-container">
        <div className="pm-head">
          <Eyebrow>{support.eyebrow}</Eyebrow>
          <h2 style={{ ...S.h2, marginTop: 10 }}>{support.heading}</h2>
          <p style={{ ...S.body, maxWidth: '64ch' }}>{support.intro}</p>
        </div>

        <div className="pm-support__grid">
          {support.panels.map(panel => (
            <article key={panel.name} className="pm-support__card">
              <span style={S.micro}>{panel.label}</span>
              <h3 style={{ ...S.h3, marginTop: 6 }}>{panel.name}</h3>
              <p style={S.small}>{panel.body}</p>

              <div className="pm-support__actions">
                {panel.email && (
                  <a href={`mailto:${panel.email}${panel.subject ? `?subject=${encodeURIComponent(panel.subject)}` : ''}`} className="pm-support__action">
                    <Mail size={15} aria-hidden="true" /> {panel.email}
                  </a>
                )}
                {panel.phone && (
                  <a href={`tel:${panel.phone.digits}`} className="pm-support__action">
                    <Phone size={15} aria-hidden="true" /> {panel.phone.display}
                  </a>
                )}
                {panel.map && (
                  <a href={panel.map.href} className="pm-support__action" target="_blank" rel="noopener noreferrer">
                    <MapPin size={15} aria-hidden="true" /> {panel.map.label}
                  </a>
                )}
              </div>

              <p style={{ ...S.small, color: 'var(--ov-grey-500)' }}>{panel.footnote}</p>
            </article>
          ))}
        </div>

        {support.closing && <p className="pm-support__closing">{support.closing}</p>}
      </div>
    </section>
  )
}

/* ── 08 · Final contact band + disclosures ────────────────────────────────── */
function DisclosureSection({ disclosures, cta }) {
  return (
    <>
      <section className="ov-section pm-final" aria-labelledby="pm-final-title">
        <div className="ov-container">
          <div className="pm-final__card">
            <div>
              <Eyebrow light>{cta.eyebrow}</Eyebrow>
              <h2 id="pm-final-title" style={{ ...S.h2Light, marginTop: 10 }}>
                {cta.title} <em style={S.accent}>{cta.titleAccent}</em>
              </h2>
              <p style={{ ...S.bodyDark, maxWidth: '52ch' }}>{cta.body}</p>
            </div>
            <div className="pm-final__actions">
              {cta.actions.map(a => (
                <AnchorButton key={a.label} href={a.href} variant={a.variant || 'mint'}>
                  {a.label}
                </AnchorButton>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pm-disclosures" aria-label="Important information">
        <div className="ov-container">
          <p className="pm-disclosures__audience">{disclosures.audience}</p>
          {disclosures.paragraphs.map((p, i) => (
            <p key={i} style={S.small}>{p}</p>
          ))}
          <p className="pm-disclosures__pending"><ShieldCheck size={14} aria-hidden="true" /> {disclosures.pending}</p>
        </div>
      </section>
    </>
  )
}

/* ── Page ─────────────────────────────────────────────────────────────────── */
export default function PartnerMicrosite({ data }) {
  const { partner, utility, hero, launch, rates, products, resources, strength, support, disclosures, cta } = data

  return (
    <main className={`pm-page pm-page--${partner}`}>
      <LocalBar utility={utility} />
      <CompactHero hero={hero} />
      {launch && <LaunchSection launch={launch} />}
      <RatesSection rates={rates} />
      <ProductsSection products={products} />
      <ResourcesSection resources={resources} />
      <StrengthSection strength={strength} />
      <SupportSection support={support} />
      <DisclosureSection disclosures={disclosures} cta={cta} />
    </main>
  )
}
