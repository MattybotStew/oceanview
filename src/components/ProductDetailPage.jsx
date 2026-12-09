// ProductDetailPage.jsx — Product detail template (Figma: 2026-Oceanview-Design / node 6951-569)
import { useState, useEffect } from 'react'
import { PillMint, PillGhost, TextLink } from './Buttons.jsx'
import CTABanner from './CTABanner.jsx'
import PageHero from './PageHero.jsx'
import { Download, ChevronRight } from 'lucide-react'

// ── Shared styles ─────────────────────────────────────────────────────────────
const S = {
  eyebrowRow:       { display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 },
  eyebrowLine:      { width: 18, height: 1, background: '#2494C1', flexShrink: 0 },
  eyebrow:          { fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 10, letterSpacing: '1.4px', textTransform: 'uppercase', color: '#2494C1' },
  sectionH2:        { fontFamily: 'var(--ov-ff-display)', fontWeight: 400, fontSize: 'clamp(22px,2.4vw,32px)', color: '#0D1F4E', letterSpacing: '-0.02em', lineHeight: 1.15, margin: 0 },
  sectionSub:       { fontFamily: 'var(--ov-ff-sans)', fontSize: 15, color: '#4A5568', lineHeight: 1.7, margin: '12px 0 0' },
  card:             { background: '#fff', border: '1px solid rgba(13,31,78,.09)', borderRadius: 12 },
  cardInner:        { padding: '24px 28px' },
  itemTitle:        { fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 14, color: '#0D1F4E', flexShrink: 0 },
  itemBody:         { fontFamily: 'var(--ov-ff-sans)', fontSize: 14, color: '#4A5568', lineHeight: 1.65, margin: 0 },
  termLabel:        { fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 13, color: '#0D1F4E', flexShrink: 0, width: 220, paddingTop: 14, paddingBottom: 14 },
  termValue:        { fontFamily: 'var(--ov-ff-sans)', fontSize: 13, color: '#4A5568', lineHeight: 1.65, flex: 1, paddingTop: 14, paddingBottom: 14 },
  footnote:         { fontFamily: 'var(--ov-ff-sans)', fontSize: 12, color: '#9CA3AF', lineHeight: 1.6, marginTop: 12 },
  disclaimer:       { fontFamily: 'var(--ov-ff-sans)', fontSize: 11, color: '#9CA3AF', lineHeight: 1.6, marginTop: 24 },
}

// ── Sub-components ────────────────────────────────────────────────────────────

function SectionHead({ eyebrow, heading, sub, subStyle }) {
  return (
    <div style={{ marginBottom: 28 }}>
      <div style={S.eyebrowRow}>
        <div style={S.eyebrowLine} />
        <span style={S.eyebrow}>{eyebrow}</span>
      </div>
      <h2 style={S.sectionH2}>{heading}</h2>
      {sub && <p style={{ ...S.sectionSub, ...subStyle }}>{sub}</p>}
    </div>
  )
}

function CheckItem({ title, body, first }) {
  return (
    <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', padding: '14px 0', borderTop: first ? 'none' : '1px solid rgba(13,31,78,.07)' }}>
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0, marginTop: 1 }}>
        <circle cx="7" cy="7" r="6.5" stroke="#2494C1" strokeOpacity="0.35"/>
        <path d="M4.5 7L6.5 9L9.5 5" stroke="#2494C1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
      <p style={{ ...S.itemBody, margin: 0 }}>
        {title && <strong style={{ color: '#0D1F4E', fontWeight: 600 }}>{title}: </strong>}
        {body}
      </p>
    </div>
  )
}

function TermRow({ label, value, first }) {
  return (
    <div className="pdt-term-row" style={{ display: 'flex', gap: 24, borderTop: first ? 'none' : '1px solid rgba(13,31,78,.07)', alignItems: 'flex-start' }}>
      <div className="pdt-term-label" style={S.termLabel}>{label}</div>
      <div style={S.termValue}>{value}</div>
    </div>
  )
}

function StrategyRow({ name, term, last }) {
  const termColors = {
    '1-Year Term':    { bg: 'rgba(36,148,193,.08)',   color: '#2494C1' },
    '2-Year Term':    { bg: 'rgba(36,148,193,.08)',   color: '#2494C1' },
    'Risk-Controlled':{ bg: 'rgba(112,186,191,.15)',  color: '#2494C1' },
    'Annual':         { bg: 'rgba(36,148,193,.08)',   color: '#2494C1' },
    'Guaranteed Cap': { bg: 'rgba(225,196,59,.15)',   color: '#8A6D00' },
  }
  const tc = termColors[term] || { bg: 'rgba(13,31,78,.06)', color: '#4A5568' }
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', background: '#fff', borderBottom: last ? 'none' : '1px solid rgba(13,31,78,.07)', gap: 16 }}>
      <span className="pdt-strategy-name" style={{ fontFamily: 'var(--ov-ff-sans)', fontSize: 14, color: '#0D1F4E' }}>{name}</span>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
        <span className="pdt-strategy-badge" style={{ background: tc.bg, color: tc.color, borderRadius: 200, padding: '4px 12px', fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 12, lineHeight: '19.2px', letterSpacing: 'normal', whiteSpace: 'nowrap' }}>{term}</span>
        <ChevronRight size={14} color="#9CA3AF" />
      </div>
    </div>
  )
}

function SurrenderScheduleTable({ terms, rows }) {
  const colW = 110
  return (
    <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch', width: '100%', borderRadius: 12, border: '1px solid rgba(13,31,78,.09)' }}>
      <div style={{ minWidth: `${60 + terms.length * colW + 48}px` }}>
        {/* Header row */}
        <div style={{ display: 'grid', gridTemplateColumns: `60px ${terms.map(() => `${colW}px`).join(' ')}`, background: 'var(--ov-navy-1000)', padding: '0 24px', borderRadius: '12px 12px 0 0' }}>
          <div className="pdt-table-year" style={{ fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 11, letterSpacing: '0.44px', textTransform: 'uppercase', color: 'rgba(242,252,255,.45)', padding: '14px 0' }}>Year</div>
          {terms.map(t => (
            <div key={t} className="pdt-table-year" style={{ fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 11, letterSpacing: '0.44px', textTransform: 'uppercase', color: 'rgba(242,252,255,.75)', padding: '14px 0', textAlign: 'center' }}>{t}</div>
          ))}
        </div>
        {/* Data rows */}
        {rows.map((row, ri) => (
          <div key={row.year} style={{ display: 'grid', gridTemplateColumns: `60px ${terms.map(() => `${colW}px`).join(' ')}`, padding: '0 24px', borderTop: ri === 0 ? 'none' : '1px solid rgba(13,31,78,.07)', background: ri % 2 === 0 ? '#fff' : 'rgba(13,31,78,.015)' }}>
            <div style={{ fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 13, color: '#6B7280', padding: '13px 0', display: 'flex', alignItems: 'center' }}>{row.year}</div>
            {row.charges.map((c, ci) => (
              <div key={ci} style={{ padding: '13px 0', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {c
                  ? <span style={{ fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 14, color: '#0D1F4E', background: 'rgba(36,148,193,.08)', borderRadius: 6, padding: '4px 12px' }}>{c}</span>
                  : <span style={{ color: 'rgba(13,31,78,.18)', fontSize: 16, lineHeight: 1 }}>—</span>
                }
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function ProductNewsletter({ eyebrow, heading, sub, consent, button }) {
  const [first, setFirst] = useState('')
  const [last, setLast] = useState('')
  const [email, setEmail] = useState('')
  const [agree, setAgree] = useState(false)
  const [done, setDone] = useState(false)
  const field = { fontFamily: 'var(--ov-ff-sans)', fontSize: 15, padding: '12px 14px', border: '1px solid rgba(13,31,78,.2)', borderRadius: 8, background: '#fff', color: '#0D1F4E', width: '100%', boxSizing: 'border-box' }
  return (
    <section style={{ background: 'var(--ov-surface-tint)' }} className="ov-section ov-section--tight">
      <div className="ov-container" style={{ maxWidth: 720 }}>
        <div style={S.eyebrowRow}><div style={S.eyebrowLine} /><span style={S.eyebrow}>{eyebrow}</span></div>
        <h2 style={S.sectionH2}>{heading}</h2>
        <p style={{ ...S.sectionSub, marginBottom: 20 }}>{sub}</p>
        {done ? (
          <p style={{ fontFamily: 'var(--ov-ff-sans)', fontSize: 15, color: 'var(--ov-navy-800)', margin: 0 }}>Thanks&mdash;you&apos;re signed up.</p>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); if (first && last && email && agree) setDone(true) }} style={{ display: 'flex', flexDirection: 'column', gap: 12 }} aria-label="Email list signup">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <input type="text" required placeholder="First Name" aria-label="First Name" autoComplete="given-name" value={first} onChange={(e) => setFirst(e.target.value)} style={field} />
              <input type="text" required placeholder="Last Name" aria-label="Last Name" autoComplete="family-name" value={last} onChange={(e) => setLast(e.target.value)} style={field} />
            </div>
            <input type="email" required placeholder="Email" aria-label="Email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} style={field} />
            <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontFamily: 'var(--ov-ff-sans)', fontSize: 13, lineHeight: 1.5, color: '#4A5568' }}>
              <input type="checkbox" required checked={agree} onChange={(e) => setAgree(e.target.checked)} style={{ marginTop: 3, flexShrink: 0, accentColor: '#2494C1' }} />
              <span>{consent}</span>
            </label>
            <button type="submit" style={{ alignSelf: 'flex-start', fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 15, background: '#70BABF', color: '#0D1F4E', border: 'none', borderRadius: 200, padding: '12px 28px', cursor: 'pointer' }}>{button}</button>
          </form>
        )}
      </div>
    </section>
  )
}

function DefinitionItem({ title, body, last, titleStyle }) {
  return (
    <div style={{ padding: '16px 0', borderBottom: last ? 'none' : '1px solid rgba(13,31,78,.07)' }}>
      <div className="pdt-item-title" style={{ ...S.itemTitle, marginBottom: 6, ...titleStyle }}>{title}</div>
      <p style={{ ...S.itemBody, margin: 0 }}>{body}</p>
    </div>
  )
}

function DownloadRow({ title, sub }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, padding: '20px 24px', background: '#fff', border: '1px solid rgba(13,31,78,.09)', borderRadius: 10, marginTop: 16 }}>
      <div>
        <div style={{ fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 14, lineHeight: '22.4px', color: '#0D1F4E', marginBottom: 3 }}>{title}</div>
        {sub && <div style={{ fontFamily: 'var(--ov-ff-sans)', fontSize: 13, lineHeight: '20.8px', color: '#4A5568' }}>{sub}</div>}
      </div>
      <button style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'none', border: '1.5px solid rgba(36,148,193,.3)', borderRadius: 8, padding: '8px 16px', fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 13, lineHeight: '29px', color: '#2494C1', cursor: 'pointer', whiteSpace: 'nowrap', transition: 'border-color .15s, background .15s' }}
        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(36,148,193,.06)'; e.currentTarget.style.borderColor = '#2494C1' }}
        onMouseLeave={e => { e.currentTarget.style.background = 'none'; e.currentTarget.style.borderColor = 'rgba(36,148,193,.3)' }}
      >
        <Download size={13} strokeWidth={2} />
        Download PDF
      </button>
    </div>
  )
}

// ── Rate Guarantee (MYGA) ─────────────────────────────────────────────────────
function CurrentRatesBlock({ currentRates }) {
  const terms = currentRates.terms || []
  const [term, setTerm] = useState(currentRates.defaultTerm || terms[0] || '')
  const rate = (currentRates.ratesByTerm && currentRates.ratesByTerm[term]) || currentRates.rate
  return (
    <>
      <SectionHead eyebrow={currentRates.eyebrow} heading={currentRates.heading} sub={currentRates.sub} />
      {terms.length > 0 && (
        <div role="tablist" aria-label="Surrender term" style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
          {terms.map(t => {
            const on = t === term
            return (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setTerm(t)}
                style={{
                  border: `1.5px solid ${on ? '#2494C1' : 'rgba(13,31,78,.15)'}`,
                  background: on ? '#2494C1' : '#fff',
                  color: on ? '#fff' : '#0D1F4E',
                  borderRadius: 200,
                  padding: '8px 18px',
                  fontFamily: 'var(--ov-ff-sans)',
                  fontWeight: 600,
                  fontSize: 13,
                  lineHeight: '20.8px',
                  cursor: 'pointer',
                }}
              >{t}</button>
            )
          })}
        </div>
      )}
      {(rate || currentRates.detail || currentRates.effectiveDate) && (
        <div style={{ ...S.card, background: 'var(--ov-navy-1000)', border: 'none', padding: '28px 32px' }}>
          {rate && <div style={{ fontFamily: 'var(--ov-ff-display)', fontWeight: 400, fontSize: 'clamp(40px,5vw,64px)', color: '#70BABF', letterSpacing: '-0.03em', lineHeight: 1 }}>{rate}</div>}
          {currentRates.detail && <p style={{ fontFamily: 'var(--ov-ff-sans)', fontSize: 15, color: 'rgba(242,252,255,.75)', margin: '12px 0 0' }}>{currentRates.detail}</p>}
          {currentRates.effectiveDate && (
            <p style={{ fontFamily: 'var(--ov-ff-sans)', fontSize: 13, fontWeight: 600, color: '#E1C43B', margin: '16px 0 0', letterSpacing: '.01em' }}>
              {currentRates.effectiveDate}
            </p>
          )}
        </div>
      )}
    </>
  )
}

function ExampleSection({ simpleExample }) {
  return (
    <section id="pdt-simple-example" style={{ scrollMarginTop: 160 }}>
      <SectionHead eyebrow={simpleExample.eyebrow} heading={simpleExample.heading} sub={simpleExample.sub} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }} className="lpl-pillars-grid">
        {simpleExample.scenarios.map(s => (
          <div key={s.title} style={{ ...S.card, padding: '20px 22px' }}>
            <div className="pdt-compare-title" style={{ ...S.itemTitle, marginBottom: 8 }}>{s.title}</div>
            <p style={S.itemBody}>{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function CreditingStrategiesBlock({ creditingStrategies, activeTab, setActiveTab }) {
  return (
    <>
      <SectionHead {...creditingStrategies} />
      <div className="pdt-strategy-tabs" style={{ display: 'flex', background: '#fff', border: '1px solid rgba(13,31,78,.09)', borderRadius: '10px 10px 0 0', overflow: 'hidden', marginBottom: 0 }}>
        {creditingStrategies.tabs.map((tab, i) => (
          <button
            key={tab.label}
            className="pdt-strategy-tab"
            onClick={() => setActiveTab(i)}
            style={{
              flex: 1, padding: '14px 8px', border: 'none', borderBottom: `2px solid ${activeTab === i ? '#2494C1' : 'transparent'}`,
              background: activeTab === i ? 'rgba(36,148,193,.05)' : 'none',
              fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 14, lineHeight: '22.4px',
              color: activeTab === i ? '#2494C1' : '#6B7280', cursor: 'pointer',
              transition: 'all .15s', whiteSpace: 'nowrap',
            }}
          >{tab.label}</button>
        ))}
      </div>
      <div style={{ background: '#fff', border: '1px solid rgba(13,31,78,.09)', borderTop: 'none', borderRadius: '0 0 10px 10px', overflow: 'hidden' }}>
        {creditingStrategies.tabs[activeTab].strategies.map((s, i) => (
          <StrategyRow key={s.name} {...s} last={i === creditingStrategies.tabs[activeTab].strategies.length - 1} />
        ))}
      </div>
      {creditingStrategies.strategyLinks && creditingStrategies.strategyLinks.length > 0 && (
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 20 }}>
          {creditingStrategies.strategyLinks.map((link, i) => (
            <TextLink key={i} style={{ lineHeight: '29px' }} onClick={() => { window.location.hash = link.href.replace('#', ''); window.scrollTo({ top: 0, behavior: 'instant' }) }}>
              {link.label}
            </TextLink>
          ))}
        </div>
      )}
    </>
  )
}

function AllocationOptionsSection({ allocationOptions }) {
  return (
    <>
      <SectionHead {...allocationOptions} />
      <div style={{ ...S.card }}>
        <div style={{ padding: '4px 28px' }}>
          {allocationOptions.items.map((item, i) => (
            <button
              key={item.title}
              type="button"
              onClick={() => item.hash && goHash(item.hash)}
              style={{
                width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                gap: 16, padding: '18px 0', background: 'none', border: 'none',
                borderTop: i === 0 ? 'none' : '1px solid rgba(13,31,78,.07)',
                textAlign: 'left', cursor: item.hash ? 'pointer' : 'default',
              }}
            >
              <div>
                <div style={{ fontFamily: 'var(--ov-ff-display)', fontWeight: 400, fontSize: 18, color: '#0D1F4E', lineHeight: 1.3 }}>{item.title}</div>
                <div style={{ fontFamily: 'var(--ov-ff-sans)', fontSize: 14, color: '#4A5568', lineHeight: 1.5, marginTop: 2 }}>{item.detail}</div>
              </div>
              <span aria-hidden="true" style={{ fontSize: 20, color: '#2494C1', flexShrink: 0 }}>›</span>
            </button>
          ))}
        </div>
      </div>
    </>
  )
}

function RateGuaranteeSection({ rateGuarantee }) {
  return (
    <>
      <SectionHead {...rateGuarantee} />
      <div style={{ ...S.card }}>
        <div style={{ ...S.cardInner }}>
          {rateGuarantee.points.map((pt, i) => (
            <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'flex-start', padding: '12px 0', borderTop: i === 0 ? 'none' : '1px solid rgba(13,31,78,.07)' }}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0, marginTop: 2 }}>
                <circle cx="7" cy="7" r="6.5" stroke="#2494C1" strokeOpacity="0.35"/>
                <path d="M4.5 7L6.5 9L9.5 5" stroke="#2494C1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <p style={{ ...S.itemBody, margin: 0 }}>{pt}</p>
            </div>
          ))}
        </div>
      </div>
      {rateGuarantee.rateNote && (
        <div style={{ marginTop: 16, padding: '16px 20px', background: 'rgba(36,148,193,.06)', border: '1px solid rgba(36,148,193,.15)', borderRadius: 10, display: 'flex', gap: 12, alignItems: 'flex-start' }}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0, marginTop: 1 }}>
            <circle cx="8" cy="8" r="7" stroke="#2494C1" strokeOpacity="0.5"/>
            <path d="M8 5v4M8 11v.5" stroke="#2494C1" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <p style={{ fontFamily: 'var(--ov-ff-sans)', fontSize: 13, color: '#1A7FAA', lineHeight: 1.6, margin: 0, ...rateGuarantee.rateNoteStyle }}>{rateGuarantee.rateNote}</p>
        </div>
      )}
    </>
  )
}

// ── Sidebar ───────────────────────────────────────────────────────────────────
const ALL_NAV_SECTIONS = [
  { id: 'current-rates',       label: 'Current rates',               key: 'currentRates'        },
  { id: 'what-is',             label: 'What is this product',        key: 'whatIs'              },
  { id: 'contract-provides',   label: 'What your contract provides', key: 'contractProvides'    },
  { id: 'what-locks',          label: 'What is locked',              key: 'lockSplit'           },
  { id: 'how-it-works',        label: 'How it works',                key: 'howItWorks'          },
  { id: 'simple-example',      label: 'A simple example',            key: 'simpleExample'       },
  { id: 'why-guaranteed-cap',  label: 'Why a guaranteed cap matters', key: 'whyGuaranteedCap'   },
  { id: 'cap-vs-interest',     label: 'Cap vs indexed interest',     key: 'capDistinction'      },
  { id: 'allocation-warning',  label: 'Allocation warning',          key: 'allocationWarning'   },
  { id: 'rate-guarantee',      label: 'Guaranteed rate details',     key: 'rateGuarantee'       },
  { id: 'crediting-strategies',label: 'Choose your growth approach', key: 'creditingStrategies' },
  { id: 'allocation-options',  label: 'Allocation Options Available', key: 'allocationOptions'  },
  { id: 'key-terms',           label: 'Key terms and specifications', key: 'keyTerms'            },
  { id: 'surrender-schedule',  label: 'Surrender charge schedule',   key: 'surrenderSchedule'   },
  { id: 'riders',              label: 'Built-in benefit provisions',  key: 'riders'              },
  { id: 'surrender-options',   label: 'End of surrender charge period', key: 'surrenderOptions' },
  { id: 'income-options',      label: 'Income payment options',       key: 'incomeOptions'       },
]

function goHash(hash) {
  if (!hash) return
  window.location.hash = String(hash).replace(/^#/, '')
}

/** Move listed section keys to the slot of the last of them, in the given order. */
function applySectionOrder(sections, order) {
  if (!order?.length) return sections
  const keys = new Set(order)
  const lastIdx = sections.reduce((acc, s, i) => (keys.has(s.key) ? i : acc), -1)
  if (lastIdx < 0) return sections
  const picked = order.map(k => sections.find(s => s.key === k)).filter(Boolean)
  const out = []
  let inserted = false
  sections.forEach((s, i) => {
    if (keys.has(s.key)) return
    if (!inserted && i > lastIdx) {
      out.push(...picked)
      inserted = true
    }
    out.push(s)
  })
  if (!inserted) out.push(...picked)
  return out
}

/** Place listed section keys immediately after another section. Used per product. */
function insertSectionsAfter(sections, insertAfter) {
  if (!insertAfter) return sections
  let out = sections
  for (const [afterKey, keys] of Object.entries(insertAfter)) {
    if (!keys?.length) continue
    const moving = new Set(keys)
    const picked = keys.map(k => out.find(s => s.key === k)).filter(Boolean)
    const rest = out.filter(s => !moving.has(s.key))
    const idx = rest.findIndex(s => s.key === afterKey)
    if (idx < 0 || !picked.length) continue
    rest.splice(idx + 1, 0, ...picked)
    out = rest
  }
  return out
}

function RidersSection({ riders }) {
  if (!riders) return null
  return (
    <section id="pdt-riders" style={{ scrollMarginTop: 160 }}>
      <SectionHead {...riders} />
      <div style={S.card}>
        <div style={{ padding: '8px 28px' }}>
          {riders.items.map((item, i) => (
            <DefinitionItem key={item.title} {...item} last={i === riders.items.length - 1} />
          ))}
        </div>
      </div>
      {riders.footnote && <p style={S.footnote}>{riders.footnote}</p>}
    </section>
  )
}

function Sidebar({ navSections, active, onNav, hideCta }) {
  return (
    <aside style={{ width: 300, flexShrink: 0, position: 'sticky', top: 'calc(var(--ov-header-h, 72px) + 24px)', alignSelf: 'flex-start' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
        <nav className="pdt-sidebar-nav" style={{ marginBottom: 24 }}>
          {navSections.map(s => {
            const isActive = active === s.id
            return (
              <button
                key={s.id}
                onClick={() => onNav(s.id)}
                className={`pdt-sidebar-nav-btn${isActive ? ' pdt-sidebar-nav-btn--active' : ''}`}
                style={{
                  display: 'block', width: '100%', textAlign: 'left',
                  background: isActive ? 'rgba(36,148,193,.08)' : 'none',
                  border: 'none', borderLeft: `3px solid ${isActive ? '#2494C1' : 'rgba(13,31,78,.10)'}`,
                  padding: '11px 16px', cursor: 'pointer',
                  fontFamily: 'var(--ov-ff-sans)', fontWeight: isActive ? 600 : 400,
                  fontSize: 13, color: isActive ? '#0D1F4E' : '#6B7280',
                  lineHeight: 1.45, transition: 'all .15s ease',
                }}
              >
                {s.label}
              </button>
            )
          })}
        </nav>
        {!hideCta && (
          <div className="pdt-sidebar-cta" style={{ background: 'var(--ov-navy-1000)', borderRadius: 12, padding: '28px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
            <p style={{ fontFamily: 'var(--ov-ff-display)', fontWeight: 400, fontSize: 18, color: '#F2FCFF', letterSpacing: '-0.01em', lineHeight: 1.3, margin: 0 }}>
              Ready to learn more? Our team can walk you through the right strategy.
            </p>
            <PillMint onClick={() => { window.location.hash = 'contact' }}>Get Started</PillMint>
          </div>
        )}
      </div>
    </aside>
  )
}

// ── Main page ─────────────────────────────────────────────────────────────────
export default function ProductDetailPage({ product }) {
  const tailBlocks = product.tailBlocks || []
  const navSections = applySectionOrder([
    ...ALL_NAV_SECTIONS.filter(s => !!product[s.key]).map(s => ({
      ...s,
      label: product.navLabels?.[s.key] || s.label,
    })),
    ...tailBlocks.map(block => ({ id: block.id, label: block.navLabel || block.heading })),
  ], product.sectionOrder)
  const orderedNav = insertSectionsAfter(navSections, product.insertAfter).map(s => (
    s.key === 'whatIs' && product.categoryShort
      ? { ...s, label: `What is ${product.categoryShort}` }
      : s
  ))

  const [activeTab, setActiveTab]         = useState(0)
  const [activeSection, setActiveSection] = useState(orderedNav[0]?.id || 'contract-provides')

  useEffect(() => {
    const ids = orderedNav.map(s => s.id)
    const observers = ids.map(id => {
      const el = document.getElementById(`pdt-${id}`)
      if (!el) return null
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id) },
        { rootMargin: '-20% 0px -70% 0px' }
      )
      obs.observe(el)
      return obs
    })
    return () => observers.forEach(o => o?.disconnect())
  }, [])

  const scrollTo = (id) => {
    const el = document.getElementById(`pdt-${id}`)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const { stats, contractProvides, currentRates, whatIs, lockSplit, howItWorks, simpleExample, whyGuaranteedCap, capDistinction, allocationWarning, rateGuarantee, creditingStrategies, allocationOptions, keyTerms, surrenderSchedule, riders, surrenderOptions, incomeOptions, cta } = product
  const deferred = new Set(product.sectionOrder || [])
  const afterHow = product.insertAfter?.howItWorks || []
  const movedKeys = new Set(Object.values(product.insertAfter || {}).flat())

  return (
    <main>

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <div className={product.heroLocalLayout ? "pdt-hero-match" : undefined} style={product.heroMobilePadding ? { "--pdt-hero-m-py": product.heroMobilePadding + "px" } : undefined}>
      <PageHero
        image={product.image}
        imgFocus={product.imgFocus}
        eyebrow={product.categoryShort || product.category}
        titleStyle={{ fontWeight: 400, fontSize: 'clamp(28px, 4vw, 57.6px)', letterSpacing: '-0.025em' }}
        title={product.heroTitle || product.name}
        subtitle={product.heroSubtitle || product.tagline}
        eyebrowStyle={product.heroEyebrowStyle}
        subtitleStyle={product.heroSubtitleStyle}
        ctaPrimary={product.heroCtaLabel || 'Explore Strategies'}
        onPrimary={() => scrollTo(product.heroPrimaryId || 'crediting-strategies')}
        ctaSecondary={product.heroCtaSecondary}
        onSecondary={() => { if (product.heroSecondaryHash) window.location.hash = product.heroSecondaryHash }}
      />
      </div>

      {/* ── Stats bar ─────────────────────────────────────────────────── */}
      <div style={{ background: '#fff', padding: '12px 0 40px' }}>
        <div className="ov-container">
          <div style={{ background: 'var(--ov-navy-1000)', borderRadius: 16, padding: '0 32px', display: 'flex' }} className="pdt-stats-row">
            {stats.map((s, i) => (
              <button
                key={s.label}
                onClick={() => s.sectionId && scrollTo(s.sectionId)}
                style={{
                  flex: 1, padding: '18px 0', paddingLeft: i > 0 ? 28 : 0,
                  borderLeft: i > 0 ? '1px solid rgba(255,255,255,.08)' : 'none',
                  marginLeft: i > 0 ? 28 : 0,
                  background: 'none', border: 'none',
                  cursor: s.sectionId ? 'pointer' : 'default',
                  textAlign: 'left',
                }}
              >
                <div className="pdt-stat-value" style={{ fontFamily: 'var(--ov-ff-display)', fontWeight: 800, fontSize: 22, color: '#71BABF', letterSpacing: '-0.44px', lineHeight: '22px' }}>{s.value}</div>
                <div className="pdt-stat-label" style={{ fontFamily: 'var(--ov-ff-sans)', fontSize: 10, fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', color: 'rgba(242,252,255,.55)', marginTop: 5, lineHeight: '16px' }}>{s.label}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── 2-col main content ────────────────────────────────────────────── */}
      <div style={{ background: 'var(--ov-surface-tint)' }} className="ov-section">
        <div className="ov-container">
          <div style={{ display: 'flex', gap: 64, alignItems: 'flex-start' }} className="pdt-layout">

            <Sidebar navSections={orderedNav} active={activeSection} onNav={scrollTo} hideCta={!!product.hideSidebarCta} />

            <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 72 }}>

              {currentRates && (
                <section id="pdt-current-rates" style={{ scrollMarginTop: 160 }}>
                  <CurrentRatesBlock currentRates={currentRates} />
                </section>
              )}

              {whatIs && (
                <section id="pdt-what-is" style={{ scrollMarginTop: 160 }}>
                  <SectionHead eyebrow={whatIs.eyebrow} heading={whatIs.heading} sub={whatIs.sub} />
                  <div style={{ ...S.card, padding: '8px 28px 16px' }}>
                    {whatIs.paragraphs.map((p, i) => (
                      <p key={i} style={{ ...S.itemBody, margin: '14px 0', lineHeight: 1.7 }}>{p}</p>
                    ))}
                  </div>
                </section>
              )}

              {/* 1 — What your contract provides */}
              <section id="pdt-contract-provides" style={{ scrollMarginTop: 160 }}>
                <SectionHead {...contractProvides} />
                <div style={{ ...S.card }}>
                  <div style={{ ...S.cardInner, paddingBottom: 8 }}>
                    <div className="pdt-key-features" style={{ fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 10, letterSpacing: '1.2px', textTransform: 'uppercase', color: '#2494C1', marginBottom: 12 }}>Key Features</div>
                    {contractProvides.items.map((item, i) => (
                      <CheckItem key={item.title} {...item} first={i === 0} />
                    ))}
                  </div>
                </div>
                {contractProvides.download && <DownloadRow {...contractProvides.download} />}
              </section>

              {lockSplit && (
                <section id="pdt-what-locks" style={{ scrollMarginTop: 160 }}>
                  <SectionHead eyebrow={lockSplit.eyebrow} heading={lockSplit.heading} sub={lockSplit.sub} />
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }} className="lpl-pillars-grid">
                    {[lockSplit.guaranteed, lockSplit.notGuaranteed].map(col => (
                      <div key={col.title} style={{ ...S.card, padding: '24px 28px' }}>
                        <div className="pdt-compare-title" style={{ ...S.itemTitle, marginBottom: 8 }}>{col.title}</div>
                        <p style={S.itemBody}>{col.body}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {howItWorks && (
                <section id="pdt-how-it-works" style={{ scrollMarginTop: 160 }}>
                  <SectionHead eyebrow={howItWorks.eyebrow} heading={howItWorks.heading} sub={howItWorks.sub} />
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {howItWorks.steps.map((step, i) => (
                      <div key={step} style={{ ...S.card, padding: '16px 20px', display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                        <span style={{ fontFamily: 'var(--ov-ff-display)', fontSize: 20, color: '#2494C1', lineHeight: 1.2 }}>{i + 1}</span>
                        <p style={{ ...S.itemBody, margin: 0 }}>{step}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {afterHow.map(key => {
                if (key === 'riders') return <RidersSection key={key} riders={riders} />
                if (key === 'rateGuarantee' && rateGuarantee) {
                  return (
                    <section key={key} id="pdt-rate-guarantee" style={{ scrollMarginTop: 160 }}>
                      <RateGuaranteeSection rateGuarantee={rateGuarantee} />
                    </section>
                  )
                }
                return null
              })}

              {simpleExample && !deferred.has('simpleExample') && !movedKeys.has('simpleExample') && (
                <ExampleSection simpleExample={simpleExample} />
              )}

              {whyGuaranteedCap && (
                <section id="pdt-why-guaranteed-cap" style={{ scrollMarginTop: 160 }}>
                  <SectionHead eyebrow={whyGuaranteedCap.eyebrow} heading={whyGuaranteedCap.heading} sub={whyGuaranteedCap.sub} />
                  {whyGuaranteedCap.worthExploring && (
                    <div style={{ ...S.card, padding: '24px 28px' }}>
                      <div className="pdt-compare-title" style={{ ...S.itemTitle, marginBottom: 6, ...whyGuaranteedCap.worthExploring.headingStyle }}>{whyGuaranteedCap.worthExploring.heading}</div>
                      {whyGuaranteedCap.worthExploring.intro && (
                        <p style={{ ...S.itemBody, margin: '0 0 8px' }}>{whyGuaranteedCap.worthExploring.intro}</p>
                      )}
                      {whyGuaranteedCap.worthExploring.bullets.map((b, i) => (
                        <CheckItem key={b} body={b} first={i === 0} />
                      ))}
                    </div>
                  )}
                </section>
              )}

              {capDistinction && (
                <section id="pdt-cap-vs-interest" style={{ scrollMarginTop: 160 }}>
                  <div style={{ border: '2px solid #8B6F00', borderRadius: 12, background: '#FFF8E6', padding: '28px 28px 8px' }}>
                    <div className={`pdt-eyebrow-flag ${capDistinction.complianceClass || ''}`} style={{ fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 11, letterSpacing: '1.2px', textTransform: 'uppercase', color: '#8B6F00', marginBottom: 10, ...capDistinction.complianceStyle }}>
                      {capDistinction.complianceLabel || 'Important distinction'}
                    </div>
                    <h2 className="pdt-box-heading" style={{ ...S.sectionH2, marginBottom: 12 }}>{capDistinction.heading}</h2>
                    <p style={{ ...S.itemBody, color: '#0D1F4E', margin: '0 0 20px' }}>{capDistinction.body}</p>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }} className="lpl-pillars-grid">
                      {[capDistinction.protection, capDistinction.tradeoff].map(col => (
                        <div key={col.title} style={{ background: '#fff', border: '1px solid rgba(139,111,0,.35)', borderRadius: 10, padding: '18px 20px' }}>
                          <div className="pdt-compare-title" style={{ ...S.itemTitle, marginBottom: 8 }}>{col.title}</div>
                          <p style={S.itemBody}>{col.body}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              )}

              {allocationWarning && (
                <section id="pdt-allocation-warning" style={{ scrollMarginTop: 160 }}>
                  <div style={{ borderLeft: '4px solid #B45309', background: '#FFF7ED', borderRadius: 12, padding: '24px 28px', border: '1px solid rgba(180,83,9,.35)', borderLeftWidth: 4 }}>
                    <div className="pdt-eyebrow-flag" style={{ fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 11, letterSpacing: '1.2px', textTransform: 'uppercase', color: '#B45309', marginBottom: 8 }}>
                      {allocationWarning.eyebrow || 'Allocation warning'}
                    </div>
                    <h2 className="pdt-box-heading pdt-box-heading--decision" style={{ ...S.sectionH2, fontSize: 'clamp(20px,2vw,26px)' }}>{allocationWarning.heading}</h2>
                    <p style={{ ...S.itemBody, color: '#0D1F4E', margin: '12px 0 0' }}>{allocationWarning.body}</p>
                    {allocationWarning.questions && (
                      <ul style={{ margin: '16px 0 0', paddingLeft: 18 }}>
                        {allocationWarning.questions.map(q => (
                          <li key={q} style={{ ...S.itemBody, color: '#0D1F4E', marginBottom: 8 }}>{q}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </section>
              )}

              {/* 2 — Guaranteed rate (MYGAs) */}
              {rateGuarantee && !deferred.has('rateGuarantee') && !movedKeys.has('rateGuarantee') && (
                <section id="pdt-rate-guarantee" style={{ scrollMarginTop: 160 }}>
                  <RateGuaranteeSection rateGuarantee={rateGuarantee} />
                </section>
              )}

              {/* 3 — Choose your growth approach (FIAs) */}
              {creditingStrategies && !deferred.has('creditingStrategies') && (
                <section id="pdt-crediting-strategies" style={{ scrollMarginTop: 160 }}>
                  <CreditingStrategiesBlock creditingStrategies={creditingStrategies} activeTab={activeTab} setActiveTab={setActiveTab} />
                </section>
              )}

              {(product.sectionOrder || []).map(key => {
                if (key === 'creditingStrategies' && creditingStrategies) {
                  return (
                    <section key={key} id="pdt-crediting-strategies" style={{ scrollMarginTop: 160 }}>
                      <CreditingStrategiesBlock creditingStrategies={creditingStrategies} activeTab={activeTab} setActiveTab={setActiveTab} />
                    </section>
                  )
                }
                if (key === 'allocationOptions' && allocationOptions) {
                  return (
                    <section key={key} id="pdt-allocation-options" style={{ scrollMarginTop: 160 }}>
                      <AllocationOptionsSection allocationOptions={allocationOptions} />
                    </section>
                  )
                }
                if (key === 'rateGuarantee' && rateGuarantee) {
                  return (
                    <section key={key} id="pdt-rate-guarantee" style={{ scrollMarginTop: 160 }}>
                      <RateGuaranteeSection rateGuarantee={rateGuarantee} />
                    </section>
                  )
                }
                if (key === 'simpleExample' && simpleExample) {
                  return <ExampleSection key={key} simpleExample={simpleExample} />
                }
                return null
              })}

              {/* 4 — Key terms */}
              <section id="pdt-key-terms" style={{ scrollMarginTop: 160 }}>
                <SectionHead {...keyTerms} />
                <div style={S.card}>
                  <div style={{ padding: '8px 28px' }}>
                    {keyTerms.items.map((item, i) => (
                      <TermRow key={item.label} {...item} first={i === 0} />
                    ))}
                  </div>
                </div>
                {keyTerms.download && <DownloadRow {...keyTerms.download} />}
                {keyTerms.footnote && <p style={S.footnote}>{keyTerms.footnote}</p>}
              </section>

              {(product.insertAfter?.keyTerms || []).includes('simpleExample') && simpleExample && (
                <ExampleSection simpleExample={simpleExample} />
              )}

              {/* 4 — Surrender charge schedule */}
              {surrenderSchedule && (
                <section id="pdt-surrender-schedule" style={{ scrollMarginTop: 160 }}>
                  <SectionHead {...surrenderSchedule} />
                  <SurrenderScheduleTable terms={surrenderSchedule.terms} rows={surrenderSchedule.rows} />
                  {surrenderSchedule.footnote && <p style={S.footnote}>{surrenderSchedule.footnote}</p>}
                  {surrenderSchedule.mva && (
                    <div style={{ marginTop: 20, padding: '24px 28px', background: '#fff', border: '1px solid rgba(36,148,193,.28)', borderRadius: 12 }}>
                      <h3 className={surrenderSchedule.mva.headingClass} style={{ ...S.sectionH2, fontSize: 'clamp(24px,2vw,28.8px)', lineHeight: '33.408px', letterSpacing: '-0.72px' }}>{surrenderSchedule.mva.heading}</h3>
                      <p style={{ ...S.itemBody, fontSize: 15, lineHeight: '25.5px', margin: '12px 0 0' }}>{surrenderSchedule.mva.body}</p>
                      {surrenderSchedule.mva.note && (
                        <p style={{ ...S.itemBody, fontSize: 15, lineHeight: '22.5px', color: '#0D1F4E', fontWeight: 600, margin: '12px 0 0' }}>{surrenderSchedule.mva.note}</p>
                      )}
                      {surrenderSchedule.mva.linkLabel && (
                        <div style={{ marginTop: 16 }}>
                          <TextLink onClick={() => goHash(surrenderSchedule.mva.hash)}>{surrenderSchedule.mva.linkLabel}</TextLink>
                        </div>
                      )}
                    </div>
                  )}
                </section>
              )}

              {/* 5 — Riders (default slot; skipped when a product promotes this block earlier) */}
              {!afterHow.includes('riders') && <RidersSection riders={riders} />}

              {/* 6 — Surrender options */}
              <section id="pdt-surrender-options" style={{ scrollMarginTop: 160 }}>
                <SectionHead {...surrenderOptions} />
                <div style={S.card}>
                  <div style={{ padding: '8px 28px' }}>
                    {surrenderOptions.items.map((item, i) => (
                      <DefinitionItem key={item.title} {...item} last={i === surrenderOptions.items.length - 1} />
                    ))}
                  </div>
                </div>
                {surrenderOptions.footnote && <p style={S.footnote}>{surrenderOptions.footnote}</p>}
                {surrenderOptions.link && (
                  <div style={{ marginTop: 16 }}>
                    <TextLink onClick={() => goHash(surrenderOptions.link.hash)}>{surrenderOptions.link.label}</TextLink>
                  </div>
                )}
              </section>

              {/* 7 — Income options */}
              <section id="pdt-income-options" style={{ scrollMarginTop: 160 }}>
                <SectionHead {...incomeOptions} />
                <div style={S.card}>
                  <div style={{ padding: '8px 28px' }}>
                    {incomeOptions.items.map((item, i) => (
                      <DefinitionItem key={item.title} {...item} last={i === incomeOptions.items.length - 1} />
                    ))}
                  </div>
                </div>
                {incomeOptions.disclaimer && <p style={{ ...S.disclaimer, ...incomeOptions.disclaimerStyle }}>{incomeOptions.disclaimer}</p>}
              </section>

              {tailBlocks.map(block => (
                <section key={block.id} id={`pdt-${block.id}`} style={{ scrollMarginTop: 160 }}>
                  <SectionHead eyebrow={block.eyebrow} heading={block.heading} sub={block.sub} subStyle={block.subStyle} />
                  {block.paragraphs && (
                    <div style={{ ...S.card, padding: '8px 28px 16px', marginBottom: block.items || block.columns ? 16 : 0 }}>
                      {block.paragraphs.map((p, i) => {
                        const isObj = typeof p === 'object'
                        return <p key={i} style={{ ...S.itemBody, margin: '14px 0', lineHeight: 1.7, ...(isObj ? p.style : {}) }}>{isObj ? p.text : p}</p>
                      })}
                    </div>
                  )}
                  {block.columns && (
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: block.items ? 16 : 0 }} className="lpl-pillars-grid">
                      {block.columns.map(col => (
                        <div key={col.title} style={{ ...S.card, padding: '24px 28px' }}>
                          <div style={{ ...S.itemTitle, marginBottom: 8 }}>{col.title}</div>
                          {col.kicker && <p style={{ ...S.itemBody, color: '#0D1F4E', fontWeight: 600, margin: '0 0 8px', ...col.kickerStyle }}>{col.kicker}</p>}
                          <p style={S.itemBody}>{col.body}</p>
                        </div>
                      ))}
                    </div>
                  )}
                  {block.items && (
                    <div style={S.card}>
                      <div style={{ padding: '8px 28px' }}>
                        {block.items.map((item, i) => (
                          <DefinitionItem key={item.title} {...item} last={i === block.items.length - 1} />
                        ))}
                      </div>
                    </div>
                  )}
                  {block.cards && (
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: block.paragraphs || block.columns || block.items ? 16 : 0 }} className="lpl-pillars-grid">
                      {block.cards.map(card => (
                        <div key={card.title} style={{ ...S.card, padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 12 }}>
                          <div style={S.itemTitle}>{card.title}</div>
                          {card.body && <p style={{ ...S.itemBody, margin: 0 }}>{card.body}</p>}
                          {card.hash && (
                            <TextLink onClick={() => goHash(card.hash)}>{card.cta || 'Learn more'}</TextLink>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                  {block.links && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: block.paragraphs || block.columns || block.items || block.cards ? 16 : 0 }}>
                      {block.links.map(link => (
                        <button
                          key={link.label}
                          type="button"
                          onClick={() => goHash(link.hash)}
                          style={{ ...S.card, padding: '18px 22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, textAlign: 'left', cursor: 'pointer', width: '100%' }}
                        >
                          <span>
                            <span style={{ display: 'block', ...S.itemTitle, fontSize: 18, lineHeight: '29px', color: '#2B3A4F', ...(block.linkTitleWeight && { fontWeight: block.linkTitleWeight }), ...(block.linkTitleLineHeight && { lineHeight: block.linkTitleLineHeight }) }}>{link.label}</span>
                            {link.detail && <span style={{ display: 'block', ...S.itemBody, marginTop: 4, ...(block.linkDetailLineHeight && { lineHeight: block.linkDetailLineHeight }) }}>{link.detail}</span>}
                          </span>
                          <ChevronRight size={16} color="#2494C1" />
                        </button>
                      ))}
                    </div>
                  )}
                  {block.footnote && <p style={S.footnote}>{block.footnote}</p>}
                </section>
              ))}

            </div>
          </div>
        </div>
      </div>

      {product.importantInfo && (
        <section className="ov-section">
          <div className="ov-container">
            <h2 style={S.sectionH2}>Important Information</h2>
            {product.importantInfo.map((p, i) => (
              <p key={i} style={{ fontFamily: 'var(--ov-ff-sans)', fontSize: 14, color: '#4A5568', lineHeight: 1.65, margin: '0 0 12px' }}>{p}</p>
            ))}
          </div>
        </section>
      )}

      {/* ── Bottom CTA ────────────────────────────────────────────────────── */}
      <section style={{ background: 'var(--ov-surface-tint)' }} className="ov-section">
        <div className="ov-container">
          <CTABanner
            eyebrow="Get Started"
            title={cta.heading}
            body={cta.sub}
            cta={cta.buttonLabel}
            headingStyle={product.ctaHeadingStyle || { fontWeight: 400, fontSize: 'clamp(28px,3vw,43.2px)', letterSpacing: '-0.025em' }}
            onClick={() => { window.location.hash = 'contact'; }}
          />
        </div>
      </section>

      {product.newsletter && <ProductNewsletter {...product.newsletter} />}

    </main>
  )
}
