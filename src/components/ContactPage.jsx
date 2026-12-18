import { PillNavy } from './Buttons.jsx'
import { Phone, Mail, Users, Headphones, FileCheck } from 'lucide-react'
import { Eyebrow } from './common.jsx'
import ContactForm from './ContactForm.jsx'

// ── Styles ────────────────────────────────────────────────────────────────────
const S = {
  pageHeaderInner: { display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 20 },
  pageEyebrowRow:  { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 },
  pageEyebrowLine: { width: 18, height: 1, background: '#2494C1', flexShrink: 0 },
  pageEyebrow:     { fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 10, letterSpacing: '1.2px', textTransform: 'uppercase', color: '#2494C1' },
  pageH1:          { fontFamily: 'var(--ov-ff-display)', fontWeight: 400, fontSize: 'clamp(32px,4.5vw,64px)', color: '#0D1F4E', letterSpacing: '-0.025em', lineHeight: 1.08, margin: 0 },
  pageLede:        { fontFamily: 'var(--ov-ff-sans)', fontSize: 'clamp(15px,1.4vw,18px)', color: '#4A5568', lineHeight: 1.65, maxWidth: '54ch', margin: 0 },

  h2:              { fontFamily: 'var(--ov-ff-display)', fontWeight: 400, fontSize: 'clamp(28px,3vw,43.2px)', color: '#0D1F4E', letterSpacing: '-0.025em', lineHeight: 1.1, margin: '0 0 12px' },
  h3:              { fontFamily: 'var(--ov-ff-display)', fontWeight: 400, fontSize: 20, color: '#0D1F4E', letterSpacing: '-0.015em', lineHeight: 1.2, margin: 0 },
  lede:            { fontFamily: 'var(--ov-ff-sans)', fontSize: 15, color: '#4A5568', lineHeight: 1.7, margin: 0, maxWidth: '56ch' },

  card:            { background: '#fff', border: '1px solid rgba(13,31,78,.08)', borderRadius: 16, padding: '28px 26px 24px', display: 'flex', flexDirection: 'column', gap: 14 },
  iconTile:        { width: 44, height: 44, borderRadius: 10, background: 'rgba(112,186,191,.16)', border: '1px solid rgba(36,148,193,.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  cardTag:         { fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 10, letterSpacing: '1.2px', textTransform: 'uppercase', color: '#2494C1' },
  cardBody:        { fontFamily: 'var(--ov-ff-sans)', fontSize: 14.5, color: '#4A5568', lineHeight: 1.6, margin: 0, flex: 1 },
  linkRow:         { display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 6 },
  contactLink:     { display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 14, color: '#0D1F4E', textDecoration: 'none' },
  emailLink:       { display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 13.5, color: '#2494C1', textDecoration: 'none' },

  // ── Dark navy form section ───────────────────────────────────────────
  formGrid:        { display: 'grid', gridTemplateColumns: '55fr 45fr', gap: 64, alignItems: 'center' },
  formLeft:        { display: 'flex', flexDirection: 'column', gap: 28 },
  formRight:       { minWidth: 0 },
  darkEyebrowRow:  { display: 'flex', alignItems: 'center', gap: 6 },
  darkEyebrowLine: { width: 18, height: 1, background: 'rgba(112,186,191,.5)', flexShrink: 0 },
  darkEyebrow:     { fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 10, letterSpacing: '1.4px', textTransform: 'uppercase', color: '#70BABF' },
  darkH2:          { fontFamily: 'var(--ov-ff-display)', fontWeight: 400, fontSize: 'clamp(28px,3.4vw,43.2px)', color: '#F2FCFF', letterSpacing: '-0.025em', lineHeight: 1.1, margin: 0 },
  darkBody:        { fontFamily: 'var(--ov-ff-sans)', fontSize: 15, color: 'rgba(242,252,255,0.68)', lineHeight: 1.7, margin: 0 },
  darkDetailRow:   { display: 'flex', flexDirection: 'row', gap: 40, flexWrap: 'wrap', marginTop: 4 },
  darkDetailItem:  { display: 'flex', flexDirection: 'column', gap: 2 },
  darkDetailLabel: { fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 10, letterSpacing: '1.2px', textTransform: 'uppercase', color: '#70BABF' },
  darkDetailVal:   { fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 15, color: '#F2FCFF' },
  formWrap:        { background: '#fff', borderRadius: 20, padding: 'clamp(28px,3vw,40px)', boxShadow: '0 12px 64px rgba(0,0,0,.28)' },
}

const DEPARTMENTS = [
  {
    icon: Users,
    tag: 'Sales Desk',
    title: 'Advisor Sales & Support',
    body: 'Assistance with product rates, illustrations, and contracting.',
    phone: '1-833-656-7455',
    phoneHref: 'tel:1-833-656-7455',
    emailLabel: 'Email Sales',
    emailHref: 'mailto:sales@oceanviewlife.com',
  },
  {
    icon: Headphones,
    tag: 'Policyholders',
    title: 'Customer Service',
    body: 'Inquiries regarding policy status, forms, beneficiary updates, and claims.',
    phone: '888-295-3815',
    phoneHref: 'tel:888-295-3815',
    emailLabel: 'Email Service',
    emailHref: 'mailto:service@oceanviewlife.com',
  },
  {
    icon: FileCheck,
    tag: 'Contracting',
    title: 'Agent Licensing & Appointments',
    body: 'Questions regarding contracting packages, licensing, and state appointments.',
    phone: '888-295-3815',
    phoneHref: 'tel:888-295-3815',
    emailLabel: 'Email Licensing',
    emailHref: 'mailto:licensing@oceanviewlife.com',
  },
]

export default function ContactPage() {
  const scrollToForm = () => {
    document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <main>
      {/* ── Page header ─────────────────────────────────────────────────── */}
      <section style={{ background: '#fff', padding: 'clamp(72px,9vw,112px) 0 48px' }}>
        <div className="ov-container">
          <div style={S.pageHeaderInner}>
            <div style={S.pageEyebrowRow}>
              <div style={S.pageEyebrowLine} />
              <span style={S.pageEyebrow}>Contact Us</span>
            </div>
            <h1 style={S.pageH1}>We're here to help.</h1>
            <p style={S.pageLede}>
              Reach our sales desk, customer service, or new business team — or find the tools you need below.
            </p>
            <div style={{ marginTop: 8 }}>
              <PillNavy onClick={scrollToForm}>Send us a message</PillNavy>
            </div>
          </div>
        </div>
      </section>

      {/* ── Department Contacts ─────────────────────────────────────────── */}
      <section style={{ background: 'var(--ov-surface-tint)' }} className="ov-section">
        <div className="ov-container">
          <div style={{ marginBottom: 40 }}>
            <Eyebrow>Support &amp; Sales</Eyebrow>
            <h2 style={S.h2}>Department Contacts</h2>
            <p style={S.lede}>
              Reach out directly to our sales desk, customer service, or administrative teams.
            </p>
          </div>
          <div className="cr-three-col">
            {DEPARTMENTS.map(d => (
              <div key={d.title} style={S.card}>
                <div style={S.iconTile}>
                  <d.icon size={20} color="var(--ov-navy-500)" strokeWidth={1.75} />
                </div>
                <div>
                  <div style={S.cardTag}>{d.tag}</div>
                  <h3 style={{ ...S.h3, marginTop: 4 }}>{d.title}</h3>
                </div>
                <p style={S.cardBody}>{d.body}</p>
                <div style={S.linkRow}>
                  <a href={d.phoneHref} className="ov-touch-target" style={S.contactLink}>
                    <Phone size={15} color="#2494C1" strokeWidth={2} />
                    {d.phone}
                  </a>
                  <a href={d.emailHref} className="ov-touch-target" style={S.emailLink}>
                    <Mail size={15} color="#2494C1" strokeWidth={2} />
                    {d.emailLabel}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Inquiry form — dark navy ─────────────────────────────────────── */}
      <section id="contact-form" style={{ background: '#001040' }} className="ov-section">
        <div className="ov-container">
          <div style={S.formGrid} className="ct-form-grid">
            <div style={S.formLeft}>
              <div style={S.darkEyebrowRow}>
                <div style={S.darkEyebrowLine} />
                <span style={S.darkEyebrow}>General Inquiry</span>
              </div>
              <h2 style={S.darkH2}>Send us a message.</h2>
              <p style={S.darkBody}>
                Not sure who to contact? Fill out the form and we'll route your inquiry to the right team — typically within one business day.
              </p>
              <div style={S.darkDetailRow}>
                {[
                  { label: 'Sales Desk',        value: '1-833-656-7455' },
                  { label: 'Customer Service',  value: '1-888-295-3815' },
                  { label: 'New Business Fax',  value: '1-888-417-3702' },
                ].map(d => (
                  <div key={d.label} style={S.darkDetailItem}>
                    <span style={S.darkDetailLabel}>{d.label}</span>
                    <span style={S.darkDetailVal}>{d.value}</span>
                  </div>
                ))}
              </div>
            </div>
            <div style={S.formRight}>
              <div style={S.formWrap}>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
