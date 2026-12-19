import { useState, useMemo, useEffect } from 'react'
import PageHero from './PageHero.jsx'
import CTABanner from './CTABanner.jsx'
import { TextLink, PillGhost } from './Buttons.jsx'
import { Download } from 'lucide-react'
import { Eyebrow } from './common.jsx'

const NAV_ITEMS = [
  { id: 'downloads',    label: 'Downloads'                  },
  { id: 'rates',        label: 'Rates', route: 'rates'      },
  { id: 'comparisons',  label: 'Comparisons'                },
  { id: 'glossary',     label: 'Glossary'                   },
  { id: 'case-studies', label: 'Case Studies / White Papers' },
];

const SCROLL_SECTIONS = NAV_ITEMS.filter(item => !item.route);

const S = {
  section:  { padding: "80px 0" },
  h2:       { fontFamily: "var(--ov-ff-display)", fontWeight: 400, fontSize: "clamp(28px, 3vw, 43.2px)", color: "#0D1F4E", letterSpacing: "-0.02em", lineHeight: 1.1, margin: "0 0 12px" },
  h3:       { fontFamily: "var(--ov-ff-display)", fontWeight: 400, fontSize: 20, color: "#0D1F4E", letterSpacing: "-0.015em", lineHeight: 1.16, margin: "0 0 8px" },
  body:     { fontFamily: "var(--ov-ff-sans)", fontSize: 15, color: "#374151", lineHeight: 1.6, margin: "0 0 12px" },
  divider:  { height: 1, background: "rgba(13,31,78,.08)", margin: "48px 0" },
  subLabel: { fontFamily: "var(--ov-ff-sans)", fontWeight: 600, fontSize: 11, letterSpacing: ".08em", textTransform: "uppercase", color: "#4A5568", marginBottom: 10 },
};

// ── DOWNLOADS ─────────────────────────────────────────────────────────────────

const BROCHURE_CARDS = [
  {
    name: "Harbourview MYGA Brochure",
    desc: "Multi-Year Guaranteed Annuity — competitive guaranteed rates across multiple terms.",
    route: "harbourview-myga",
    pdf: "https://oceanviewlife.my.salesforce.com/sfc/p/6g000005gt9s/a/Dm0000004H16/tCZSVqx_m8Viji32FORDn1EYj4YWHcjx2Fhk05ca9Pc",
  },
  {
    name: "Harbourview MYGA Spec Sheet",
    desc: "Multi-Year Guaranteed Annuity — competitive guaranteed rates across multiple terms.",
    route: "harbourview-myga",
    pdf: "https://oceanviewlife.my.salesforce.com/sfc/p/6g000005gt9s/a/Dm0000004H1B/GAWFdnGDe8YW83V83W8BF9zYK06DJMFCOhGy8UA8R8M",
  },
  {
    name: "Sky Harbourview MYGA Brochure",
    desc: "Enhanced MYGA with nursing home waiver and strong rate bands.",
    route: "sky-harbourview-myga",
    pdf: "https://oceanviewlife.my.salesforce.com/sfc/p/6g000005gt9s/a/Dm0000004H1G/3hK3C3wDqqSsSCwKwQ7xYt7TMSjdQsG05.sj5uQECwM",
  },
  {
    name: "Sky Harbourview MYGA Spec Sheet",
    desc: "Enhanced MYGA with nursing home waiver and strong rate bands.",
    route: "sky-harbourview-myga",
    pdf: "https://oceanviewlife.my.salesforce.com/sfc/p/6g000005gt9s/a/Dm0000004H1H/4Kl_Rz5Awnht8yxnckD6XNlyEr2JRBKDSvhbdCqVJWY",
  },
  {
    name: "CurrentRate MYGA Brochure",
    desc: "Flexible premium annuity with competitive current rates and annual reset.",
    route: "current-rate-fia",
    pdf: "https://oceanviewlife.my.salesforce.com/sfc/p/6g000005gt9s/a/Pd000004yFuj/OgVcFOAbUbq7E5I51eb0LCoL2nffj8PRL7OT7phniTs",
  },
  {
    name: "CurrentRate MYGA Spec Sheet",
    desc: "Flexible premium annuity with competitive current rates and annual reset.",
    route: "current-rate-fia",
    pdf: "https://oceanviewlife.my.salesforce.com/sfc/p/6g000005gt9s/a/Pd000006AFFF/qbRmAMfjULecnB6qyk3Bpr1b17emQOrYs6h23aOGda8",
  },
  {
    name: "Harbourview FIA Brochure",
    desc: "Balanced growth with principal protection and multiple indexing strategies.",
    route: "harbourview-fia",
    pdf: "https://oceanviewlife.my.salesforce.com/sfc/p/6g000005gt9s/a/Pd000005NleT/ISTBE3iEZCusPX0Kw2yhO0orYuaQ2vRFL4H_kKn1EYc",
  },
  {
    name: "Harbourview FIA Spec Sheet",
    desc: "Balanced growth with principal protection and multiple indexing strategies.",
    route: "harbourview-fia",
    pdf: "https://oceanviewlife.my.salesforce.com/sfc/p/6g000005gt9s/a/Dm0000004H17/wuFLbTaYR8E4UBwFfBRHwgk9fxrDmAS.r9T7ln9E_1w",
  },
  {
    name: "CapLock FIA Brochure",
    desc: "Guaranteed cap rates and participation choices — zero market risk.",
    route: "caplock",
    pdf: "https://oceanviewlife.my.salesforce.com/sfc/p/6g000005gt9s/a/Pd000003FyyD/WrIVA_NTYKPH351NTgXbZl42cMziLWZ7G5r_tNCWNYI",
  },
  {
    name: "CapLock FIA Spec Sheet",
    desc: "Guaranteed cap rates and participation choices — zero market risk.",
    route: "caplock",
    pdf: "https://oceanviewlife.my.salesforce.com/sfc/p/6g000005gt9s/a/Pd000003872b/4HMlyq6tY.wf122twJNYXNI9XUz6.kiWMo5H1xLmXUs",
  },
];

const APP_PACKETS = [
  { name: "MYGA Application Packet", desc: "Includes application, suitability questionnaire, rate agreement." },
  { name: "FIA Application Packet",  desc: "Indexed annuity application & index disclosures." },
];

const SERVICE_FORMS = [
  { label: "Acord Transfer Form", href: "https://oceanviewlife.com/wp-content/uploads/2024/02/ACORD-0951e-2017-06-Acroform-Rev-11.2023.pdf" },
  { label: "Additional Beneficiary Form", href: "https://oceanviewlife.com/wp-content/uploads/2023/10/Bene_Addtl-Form-Rev.-03.23.pdf" },
  { label: "Additional Trustee Form", href: "https://oceanviewlife.com/wp-content/uploads/2023/10/Addtl_Trustee-Form-Rev.-03.23.pdf" },
  { label: "Automatic Withdrawals Request Form", href: "https://oceanviewlife.com/wp-content/uploads/2025/04/Automatic-Withdrawal-Form-Rev.-04.2025.pdf" },
  { label: "Change of Address", href: "https://oceanviewlife.com/wp-content/uploads/2023/10/OVLAC-Contract-Service-Change-Form-REV-02-21-1.pdf" },
  { label: "Change of Beneficiary", href: "https://oceanviewlife.com/wp-content/uploads/2023/10/OVLAC-Contract-Service-Change-Form-REV-02-21-1.pdf" },
  { label: "Contract Information Change Form", href: "https://oceanviewlife.com/wp-content/uploads/2023/10/OVLAC-Contract-Service-Change-Form-REV-02-21-1.pdf" },
  { label: "Death Claim Form", href: "https://oceanviewlife.com/wp-content/uploads/2020/07/Fillable-Death-Claim-Ppwk-Rev-01.2024.pdf" },
  { label: "Direct Deposit Form", href: "https://oceanviewlife.com/wp-content/uploads/2023/10/Electronic-Funds-Deposit-Authorization-Form-Rev.-10.22.pdf" },
  { label: "Inherited Contract Form", href: "https://oceanviewlife.com/wp-content/uploads/2023/10/Inherited-Contract-Form-Rev-03.23.pdf" },
  { label: "Name Change", href: "https://oceanviewlife.com/wp-content/uploads/2023/10/OVLAC-Contract-Service-Change-Form-REV-02-21-1.pdf" },
  { label: "Non-Resident Sales Form", href: "https://oceanviewlife.com/wp-content/uploads/2023/10/Non-Resident-Sales-Form-03.23.pdf" },
  { label: "Non-US Citizen Form", href: "https://oceanviewlife.com/wp-content/uploads/2023/10/Non_US-Citizen-Rev.-03.23.pdf" },
  { label: "Partial/Full Withdrawal Request", href: "https://oceanviewlife.com/wp-content/uploads/2021/02/Partial_Full-Withdrawal-Form-Rev.-07.2025.pdf" },
  { label: "Qualified Charitable Distribution (QCD) Request", href: "https://oceanviewlife.com/wp-content/uploads/2023/10/OVLAC-QCD-Form-00000004.pdf" },
  { label: "Request for Copy of Contract", href: "https://oceanviewlife.com/wp-content/uploads/2023/10/OVLAC-Contract-Service-Change-Form-REV-02-21-1.pdf" },
  { label: "Request for Copy of Past Contract Statement", href: "https://oceanviewlife.com/wp-content/uploads/2021/02/OVLAC-Contract-Service-Change-Form-REV-02-21-1.pdf" },
  { label: "RMD Request Form", href: "https://oceanviewlife.com/wp-content/uploads/2025/04/RMD-Form-Rev.-04.2025.pdf" },
  { label: "Roth IRA Conversion Form", href: "https://oceanviewlife.com/wp-content/uploads/2021/01/Roth-IRA-Conversion-Form-1.pdf" },
  { label: "State Tax Withholding Rules", href: "https://oceanviewlife.com/wp-content/uploads/2026/08/2026-State-Tax-Withholdings-1.pdf" },
  { label: "Transfer of Values Form", href: "https://oceanviewlife.com/wp-content/uploads/2024/04/TOV-Form-Rev.-01.2024.pdf" },
  { label: "Trust Verification Form", href: "https://oceanviewlife.com/wp-content/uploads/2022/05/Trust-Form-Rev.-05.2023.pdf" },
  { label: "Trusted Contact Form", href: "https://oceanviewlife.com/wp-content/uploads/2023/04/OVLAC_TCAF_Trusted-Contact-06.266.pdf" },
  { label: "W-4P", href: "https://oceanviewlife.com/wp-content/uploads/2026/06/2026-Form-W-4P.pdf" },
  { label: "W-4R", href: "https://oceanviewlife.com/wp-content/uploads/2026/06/2026-Form-W-4R.pdf" },
];

function BrochureCard({ name, desc, route, pdf }) {
  return (
    <div style={{ background: "#fff", borderRadius: 14, padding: "24px 20px 20px", display: "flex", flexDirection: "column", gap: 12, border: "1px solid rgba(13,31,78,.08)" }}>
      <div>
        <h3 style={S.h3}>{name}</h3>
        <p style={{ fontFamily: "var(--ov-ff-sans)", fontSize: 14.5, color: "#4A5568", lineHeight: 1.5, margin: 0 }}>{desc}</p>
      </div>
      <div style={{ display: "flex", gap: 14, marginTop: "auto", paddingTop: 4, alignItems: "center", flexWrap: "wrap" }}>
        <TextLink onClick={() => { window.location.hash = route; }} style={{ fontSize: 12, color: "#1A3070" }}>View Page</TextLink>
        <a
          href={pdf}
          target="_blank"
          rel="noopener noreferrer"
          className="ov-touch-target"
          style={{
            fontFamily: "var(--ov-ff-sans)", fontWeight: 600, fontSize: 14, color: "#0D1F4E",
            border: "1px solid rgba(13,31,78,.22)", borderRadius: 200, padding: "7px 14px",
            display: "inline-flex", alignItems: "center", gap: 6, textDecoration: "none",
          }}
        >
          <Download size={12} strokeWidth={2} /> Download PDF
        </a>
      </div>
    </div>
  );
}

export function DownloadsTab() {
  return (
    <div style={S.section}>
      <Eyebrow>Product Brochures</Eyebrow>
      <h2 style={S.h2}>Brochures & spec sheets</h2>
      <p style={{ ...S.body, marginBottom: 4 }}>
        Product brochures, applications, and service forms for Oceanview products. Click to view or download PDFs.
      </p>
      <p style={{ fontFamily: "var(--ov-ff-sans)", fontStyle: "italic", fontSize: 13, color: "#9CA3AF", lineHeight: 1.6, margin: "0 0 28px" }}>
        *All PDF forms reflect latest revisions (March 2026). For agent use only.
      </p>

      <div className="cr-brochure-grid">
        {BROCHURE_CARDS.map(b => <BrochureCard key={b.name} {...b} />)}
      </div>

      <div style={S.divider} />

      {/* Application Packets */}
      <h2 style={{ ...S.h2, marginBottom: 16 }}>Applications (MYGA / FIA Packets)</h2>
      <div style={{ height: 1, background: "rgba(13,31,78,.12)", marginBottom: 28 }} />
      <div className="cr-two-col">
        {APP_PACKETS.map(p => (
          <div key={p.name} style={{ background: "#fff", borderRadius: 14, padding: "24px 22px 20px", display: "flex", flexDirection: "column", gap: 12, border: "1px solid rgba(13,31,78,.08)" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, flex: 1 }}>
              <h3 style={S.h3}>{p.name}</h3>
              <p style={{ fontFamily: "var(--ov-ff-sans)", fontSize: 14.5, color: "#4A5568", lineHeight: 1.5, margin: 0 }}>{p.desc}</p>
            </div>
            <PillGhost
              onClick={() => { window.location.hash = 'brochures'; }}
              style={{ alignSelf: "flex-start", marginTop: 8, fontSize: 14 }}
            >
              Review Application Packets
            </PillGhost>
          </div>
        ))}
      </div>

      <div style={S.divider} />

      {/* Service Forms */}
      <h2 style={{ ...S.h2, marginBottom: 16 }}>Service Forms (Post-issue)</h2>
      <div style={{ height: 1, background: "rgba(13,31,78,.12)", marginBottom: 28 }} />
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        {SERVICE_FORMS.map(f => (
          <a
            key={f.label}
            href={f.href}
            target="_blank"
            rel="noopener noreferrer"
            className="ov-touch-target"
            style={{
              fontFamily: "var(--ov-ff-sans)", fontWeight: 600, fontSize: 13, color: "#0D1F4E",
              background: "#e2f1f2", border: "none", borderRadius: 200, padding: "11px 22px",
              cursor: "pointer", textDecoration: "none", display: "inline-flex", alignItems: "center",
            }}
          >
            {f.label}
          </a>
        ))}
      </div>
    </div>
  );
}

// ── RATES (exported for NewsroomPage) ─────────────────────────────────────────

const MYGA_BANDS = [
  { band: "Premier ($100k+)", rates: ["4.95%", "5.20%", "4.90%", "4.85%", "4.75%", "5.10%", "4.65%"] },
  { band: "Senior ($50k+)",   rates: ["4.65%", "4.90%", "4.75%", "4.65%", "4.55%", "4.85%", "4.45%"] },
  { band: "Standard ($10k+)", rates: ["4.35%", "4.60%", "4.45%", "4.35%", "4.25%", "4.55%", "4.15%"] },
];
const RATE_TERMS = ["2 Yr", "3 Yr", "4 Yr", "5 Yr", "6 Yr", "7 Yr", "10 Yr"];

const CA_BANDS = [
  { band: "Premier ($100k+)", rates: ["4.80%", "5.05%", "4.75%", "4.70%", "4.60%", "4.95%", "4.50%"] },
  { band: "Senior ($50k+)",   rates: ["4.50%", "4.75%", "4.60%", "4.50%", "4.40%", "4.70%", "4.30%"] },
  { band: "Standard ($10k+)", rates: ["4.20%", "4.45%", "4.30%", "4.20%", "4.10%", "4.40%", "4.00%"] },
];

const FIA_PRODUCTS = [
  {
    name: "Harbourview FIA",
    strategies: [
      { strategy: "S&P 500 Annual Point-to-Point", type: "Cap",           value: "10.00%"  },
      { strategy: "S&P 500 Monthly Average",       type: "Cap",           value: "12.00%"  },
      { strategy: "Nasdaq-100 Annual P-to-P",      type: "Cap",           value: "11.50%"  },
      { strategy: "Russell 2000 Annual P-to-P",    type: "Cap",           value: "10.50%"  },
      { strategy: "Fixed Strategy",                type: "Guaranteed",    value: "4.25%"   },
    ],
  },
  {
    name: "CapLock FIA",
    strategies: [
      { strategy: "S&P 500 Annual Point-to-Point", type: "Cap (Locked)",  value: "9.50%"   },
      { strategy: "S&P 500 2-Yr Point-to-Point",   type: "Cap (Locked)",  value: "18.00%"  },
      { strategy: "Nasdaq-100 Annual P-to-P",      type: "Cap (Locked)",  value: "11.00%"  },
      { strategy: "S&P 500 Par Rate",              type: "Participation", value: "45.00%"  },
      { strategy: "Fixed Strategy",                type: "Guaranteed",    value: "4.00%"   },
    ],
  },
];

const rateTableStyle = { width: "100%", borderCollapse: "collapse", fontFamily: "var(--ov-ff-sans)", fontSize: 14, minWidth: 520 };
const thBase = { padding: "14px 16px", fontWeight: 600, color: "rgba(242,252,255,.5)", fontSize: 11, letterSpacing: "0.8px", textTransform: "uppercase" };

function RateSubNav({ active, onChange }) {
  const tabs = ["MYGA Rates", "FIA Caps & Participation", "California Rates"];
  return (
    <div style={{ display: "flex", marginBottom: 32, borderBottom: "1px solid #e8e5e5", overflowX: "auto", WebkitOverflowScrolling: "touch" }}>
      {tabs.map(t => {
        const isActive = active === t;
        return (
          <button key={t} onClick={() => onChange(t)} style={{
            flex: "1 0 0",
            minWidth: 100,
            height: 51,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "0 24px",
            border: "none",
            borderRight: "1px solid #e8e5e5",
            fontFamily: "var(--ov-ff-sans)",
            fontWeight: 600,
            fontSize: 13,
            color: "#001F54",
            whiteSpace: "nowrap",
            cursor: "pointer",
            background: isActive ? "rgba(226,241,242,0.6)" : "transparent",
            transition: "background .15s",
          }}
            onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = "rgba(226,241,242,0.35)"; }}
            onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = "transparent"; }}
          >{t}</button>
        );
      })}
    </div>
  );
}

function MYGARates({ bands, terms, note }) {
  return (
    <>
      <div style={{ overflowX: "auto", borderRadius: 12, border: "1px solid rgba(13,31,78,.08)", background: "#fff" }}>
        <table style={rateTableStyle}>
          <thead>
            <tr style={{ background: "var(--ov-navy-1000)" }}>
              <th style={{ ...thBase, textAlign: "left" }}>Band / Term</th>
              {terms.map(t => <th key={t} style={{ ...thBase, textAlign: "center" }}>{t}</th>)}
            </tr>
          </thead>
          <tbody>
            {bands.map((row, i) => (
              <tr key={row.band} style={{ borderBottom: i < bands.length - 1 ? "1px solid rgba(13,31,78,.07)" : "none", background: i % 2 === 0 ? "#fff" : "var(--ov-surface-tint)" }}>
                <td style={{ padding: "16px", fontWeight: 600, color: "#0D1F4E", fontSize: 13 }}>{row.band}</td>
                {row.rates.map((r, j) => (
                  <td key={j} style={{ padding: "16px 12px", textAlign: "center", color: "#2494C1", fontWeight: 600, fontFamily: "var(--ov-ff-display)", fontSize: 16 }}>{r}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={{ fontFamily: "var(--ov-ff-sans)", fontSize: 12, color: "#9CA3AF", margin: "12px 0 28px", lineHeight: 1.5 }}>
        {note}
      </p>
      <button style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#fff", border: "1.5px solid rgba(13,31,78,.2)", borderRadius: 8, padding: "10px 18px", fontFamily: "var(--ov-ff-sans)", fontWeight: 600, fontSize: 13, color: "#233D7C", cursor: "pointer" }}>
        <Download size={13} strokeWidth={2} /> Download Full Rate Sheet (PDF)
      </button>
    </>
  );
}

function FIARates() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
      {FIA_PRODUCTS.map(prod => (
        <div key={prod.name}>
          <h3 style={{ ...S.h3, marginBottom: 16 }}>{prod.name}</h3>
          <div style={{ overflowX: "auto", borderRadius: 12, border: "1px solid rgba(13,31,78,.08)", background: "#fff" }}>
            <table style={{ ...rateTableStyle, minWidth: 480 }}>
              <thead>
                <tr style={{ background: "var(--ov-navy-1000)" }}>
                  <th style={{ ...thBase, textAlign: "left" }}>Strategy</th>
                  <th style={{ ...thBase, textAlign: "center" }}>Type</th>
                  <th style={{ ...thBase, textAlign: "center" }}>Rate</th>
                </tr>
              </thead>
              <tbody>
                {prod.strategies.map((s, i) => (
                  <tr key={s.strategy} style={{ borderBottom: i < prod.strategies.length - 1 ? "1px solid rgba(13,31,78,.07)" : "none", background: i % 2 === 0 ? "#fff" : "var(--ov-surface-tint)" }}>
                    <td style={{ padding: "14px 16px", color: "#0D1F4E", fontSize: 13, fontWeight: 500 }}>{s.strategy}</td>
                    <td style={{ padding: "14px 12px", textAlign: "center", color: "#6B7280", fontSize: 12 }}>{s.type}</td>
                    <td style={{ padding: "14px 12px", textAlign: "center", color: "#2494C1", fontWeight: 600, fontFamily: "var(--ov-ff-display)", fontSize: 16 }}>{s.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
      <p style={{ fontFamily: "var(--ov-ff-sans)", fontSize: 12, color: "#9CA3AF", lineHeight: 1.5 }}>
        Cap rates and participation rates are declared at the start of each contract year and guaranteed for that term. Subject to change for new contracts.
      </p>
    </div>
  );
}

export function RatesTab() {
  const [sub, setSub] = useState("MYGA Rates");

  return (
    <div style={S.section}>
      <Eyebrow>Current Annuity Rates</Eyebrow>
      <h2 style={S.h2}>Rates</h2>
      <p style={{ ...S.body, marginBottom: 28 }}>
        Effective May 28, 2026. Subject to change without notice. View guaranteed rates by product and distribution band.
      </p>

      <RateSubNav active={sub} onChange={setSub} />

      {sub === "MYGA Rates" && (
        <MYGARates
          bands={MYGA_BANDS}
          terms={RATE_TERMS}
          note="Rates guaranteed for full term. 10% free withdrawal beginning year 2. Premier band requires $100k+ annual premium."
        />
      )}
      {sub === "FIA Caps & Participation" && <FIARates />}
      {sub === "California Rates" && (
        <MYGARates
          bands={CA_BANDS}
          terms={RATE_TERMS}
          note="California rate filings may differ from general rates. Rates effective May 28, 2026. Subject to state-specific approval requirements."
        />
      )}
    </div>
  );
}

// ── COMPARISONS ───────────────────────────────────────────────────────────────

const COMPARISONS = [
  {
    title: "How Oceanview MYGAs Compare",
    desc: "A Comparison of AM Best A rated (or higher) insurance carriers offering the highest rates for 2, 3, and 4-year Multi- Year Guaranteed Annuities (MYGAs)",
    route: "how-oceanview-mygas-compare",
  },
  {
    title: "Harbourview MYGA vs. CurrentRate",
    desc: "Comparison of Two Oceanview's MYGA options across rate bands, terms, and accumulated value.",
    route: "harbourview-currentrate-myga-comparison",
  },
  {
    title: "CapLock FIA vs. Harbourview FIA",
    desc: "Compare Oceanview's two flagship FIA products across crediting strategies, cap rates, and guarantees.",
    route: "caplock-harbourview-fia-comparison",
  },
];

function ComparisonsTab() {
  return (
    <div style={S.section}>
      <Eyebrow>Product Comparisons</Eyebrow>
      <h2 style={S.h2}>How our products compare</h2>
      <p style={{ ...S.body, marginBottom: 32 }}>Side-by-side breakdowns of Oceanview MYGAs and FIAs to help guide client conversations.</p>
      <div className="cr-three-col">
        {COMPARISONS.map(c => (
          <div key={c.title} style={{ background: "rgba(112,186,191,0.2)", borderRadius: 14, padding: "28px 24px 22px", display: "flex", flexDirection: "column", gap: 14 }}>
            <h3 style={{ ...S.h3, margin: 0 }}>{c.title}</h3>
            <p style={{ fontFamily: "var(--ov-ff-sans)", fontSize: 14.5, color: "#4A5568", lineHeight: 1.5, margin: 0, flex: 1 }}>{c.desc}</p>
            <TextLink onClick={() => { window.location.hash = c.route; }} color="#1A3070" style={{ fontSize: 12 }}>Compare Features</TextLink>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── GLOSSARY ──────────────────────────────────────────────────────────────────

const GLOSSARY_TERMS = [
  { term: "1035 Exchange",                   def: "The tax-exempt transfer of an existing annuity policy to a new annuity or life insurance policy, covering the same person." },
  { term: "Accumulation Period",             def: "The phase of an annuity in which premium deposits and interest compounds, prior to the payout phase beginning." },
  { term: "Annuitant",                       def: "The person whose life is measured to determine annuity payments. Often the same as the contract owner." },
  { term: "Beneficiary",                     def: "The person entitled to receive death benefit proceeds upon the death of the annuitant or contract owner." },
  { term: "Cap Rate",                        def: "The maximum percent of an index's gain credited to an indexed annuity in a given crediting period." },
  { term: "Fixed Annuity",                   def: "An annuity with contractual interest-rate guarantees and protection against direct stock-market losses, subject to contract terms." },
  { term: "Free Withdrawal",                 def: "A provision allowing the contract owner to withdraw a specified percentage of the account value each year without surrender charges." },
  { term: "Market Value Adjustment (MVA)",   def: "An adjustment applied to withdrawals taken during the surrender charge period, based on changes in interest rates." },
  { term: "Participation Rate",              def: "A percentage of the index gain that the policyholder receives in a fixed indexed annuity crediting strategy." },
  { term: "Required Minimum Distribution",   def: "The minimum amount that must be withdrawn annually from certain tax-qualified retirement accounts, generally beginning at age 73 or 75 depending on birth year, subject to applicable IRS rules and exceptions." },
  { term: "Surrender Charge",                def: "A fee applied to early withdrawals that declines over the surrender charge period until it reaches zero." },
  { term: "Tax Deferral",                    def: "The postponement of income taxes on annuity earnings until funds are withdrawn, allowing greater compounding over time." },
];

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

function GlossaryTab() {
  const [query, setQuery]   = useState("");
  const [letter, setLetter] = useState("");

  const filtered = useMemo(() => {
    return GLOSSARY_TERMS.filter(g => {
      const matchesLetter = !letter || g.term.toUpperCase().startsWith(letter);
      const matchesQuery  = !query.trim() || g.term.toLowerCase().includes(query.toLowerCase()) || g.def.toLowerCase().includes(query.toLowerCase());
      return matchesLetter && matchesQuery;
    });
  }, [query, letter]);

  return (
    <div style={S.section}>
      <Eyebrow>Annuity Glossary</Eyebrow>
      <h2 style={S.h2}>Key terms, defined</h2>
      <p style={{ ...S.body, marginBottom: 24 }}>Quick definitions of key terms you'll encounter in Oceanview contracts and client conversations.</p>

      <input
        type="text"
        aria-label="Search glossary terms or definitions"
        placeholder="Search terms or definitions…"
        value={query}
        onChange={e => { setQuery(e.target.value); setLetter(""); }}
        style={{ width: "100%", boxSizing: "border-box", fontFamily: "var(--ov-ff-sans)", fontSize: 14, color: "#0D1F4E", padding: "12px 16px", border: "1.5px solid rgba(13,31,78,.15)", borderRadius: 10, outline: "none", marginBottom: 20, background: "#fff" }}
      />

      <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 36 }}>
        {ALPHABET.map(l => {
          const hasTerms = GLOSSARY_TERMS.some(g => g.term.toUpperCase().startsWith(l));
          return (
            <button key={l} onClick={() => { setLetter(letter === l ? "" : l); setQuery(""); }} style={{
              width: 30, height: 30, borderRadius: 6, border: "none",
              fontFamily: "var(--ov-ff-sans)", fontWeight: 600, fontSize: 12,
              cursor: hasTerms ? "pointer" : "default",
              background: letter === l ? "var(--ov-navy-900)" : hasTerms ? "var(--ov-surface-tint)" : "transparent",
              color: letter === l ? "#fff" : hasTerms ? "var(--ov-navy-900)" : "#CBD5E0",
              transition: "all .12s ease",
            }}>{l}</button>
          );
        })}
      </div>

      <div>
        {filtered.length > 0 ? filtered.map((g) => (
          <div key={g.term} style={{ padding: "20px 0", borderTop: "1px solid rgba(13,31,78,.08)" }}>
            <div style={{ fontFamily: "var(--ov-ff-display)", fontWeight: 400, fontSize: 19, color: "#0D1F4E", marginBottom: 6 }}>{g.term}</div>
            <p style={{ fontFamily: "var(--ov-ff-sans)", fontSize: 14, color: "#4A5568", lineHeight: 1.68, margin: 0 }}>{g.def}</p>
          </div>
        )) : (
          <p style={{ color: "#9CA3AF", fontFamily: "var(--ov-ff-sans)", fontSize: 15, padding: "32px 0" }}>No terms found.</p>
        )}
        {filtered.length > 0 && <div style={{ height: 1, background: "rgba(13,31,78,.08)", marginTop: 0 }} />}
      </div>
    </div>
  );
}

// ── CASE STUDIES ─────────────────────────────────────────────────────────────

const CASE_STUDIES = [
  {
    tag: "Case Study",
    title: "Leave a Legacy with the Harbourview FIA",
    desc: "Meet John and Betty, both have entered their late 70’s and have enjoyed a fantastic life so far!",
    cta: "Read summary",
    route: "harbourview-fia",
  },
  {
    tag: "White Papers",
    title: "Alzheimer’s Awareness",
    desc: "Facing an Alzheimer’s diagnosis can be overwhelming, but taking proactive steps to protect your finances is crucial.",
    cta: "Read summary",
    route: "alzheimers-awareness",
  },
];

function CaseStudiesSection() {
  return (
    <div style={S.section}>
      <Eyebrow>Case Studies &amp; White Papers</Eyebrow>
      <h2 style={S.h2}>Real-world articles, market perspectives, and agent guides.</h2>
      <div className="cr-two-col" style={{ marginTop: 32 }}>
        {CASE_STUDIES.map(c => (
          <div key={c.title} style={{ background: "rgba(112,186,191,0.2)", borderRadius: 14, padding: "28px 24px 22px", display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ fontFamily: "var(--ov-ff-sans)", fontWeight: 600, fontSize: 10, letterSpacing: "1.2px", textTransform: "uppercase", color: "#2494C1" }}>{c.tag}</div>
            <h3 style={{ ...S.h3, margin: 0 }}>{c.title}</h3>
            <p style={{ fontFamily: "var(--ov-ff-sans)", fontSize: 14.5, color: "#4A5568", lineHeight: 1.5, margin: 0, flex: 1 }}>{c.desc}</p>
            <TextLink onClick={() => { window.location.hash = c.route; }} color="#1A3070" style={{ fontSize: 12 }}>{c.cta}</TextLink>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── TAB NAV ───────────────────────────────────────────────────────────────────

const NAV_H = 51; // px — height of the sticky tab nav
const HEADER_H = 72; // px — site header height

const ctS = {
  ctTab:         { flex: '1 0 0', minWidth: 140, height: 51, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 24px', borderTop: 'none', borderLeft: 'none', borderBottom: 'none', borderRight: '1px solid #e8e5e5', fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 13, color: '#001F54', whiteSpace: 'nowrap', cursor: 'pointer', transition: 'background .15s', letterSpacing: '.01em' },
  ctTabActive:   { background: 'rgba(226,241,242,0.6)' },
  ctTabInactive: { background: 'transparent' },
};

function TabNav({ active, items }) {
  const handleTab = (item) => {
    if (item.route) {
      window.location.hash = item.route;
      return;
    }
    const el = document.getElementById(item.id);
    if (!el) return;
    history.replaceState(null, '', `${window.location.pathname}#client-resources?tab=${item.id}`);
    const top = el.getBoundingClientRect().top + window.scrollY - HEADER_H - NAV_H;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <nav aria-label="Client Resources sections" style={{ background: '#fff', position: 'sticky', top: HEADER_H, zIndex: 50 }}>
      <div className="ov-container">
        <div style={{ display: 'flex', borderBottom: '1px solid #e8e5e5', overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
          {items.map(t => {
            const isActive = !t.route && active === t.id;
            return (
              <button
                key={t.id}
                onClick={() => handleTab(t)}
                className="ov-contact-tab"
                style={{ ...ctS.ctTab, ...(isActive ? ctS.ctTabActive : ctS.ctTabInactive) }}
                onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = 'rgba(226,241,242,0.35)'; }}
                onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent'; }}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

// ── PAGE ──────────────────────────────────────────────────────────────────────

const SECTION_BG = {
  downloads:      "var(--ov-surface-tint)",
  comparisons:    "#fff",
  glossary:       "var(--ov-surface-tint)",
  'case-studies': "#fff",
};

export default function ClientResourcesPage({ tab }) {
  const initialTab = SCROLL_SECTIONS.find(n => n.id === tab) ? tab : 'downloads';
  const [activeSection, setActiveSection] = useState(initialTab);

  useEffect(() => {
    const observers = SCROLL_SECTIONS.map(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { rootMargin: `-${HEADER_H + NAV_H + 1}px 0px -55% 0px`, threshold: 0 }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach(o => o?.disconnect());
  }, []);

  useEffect(() => {
    if (!tab) return;
    if (tab === 'rates') {
      window.location.hash = 'rates';
      return;
    }
    const el = document.getElementById(tab);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - HEADER_H - NAV_H;
      requestAnimationFrame(() => {
        window.scrollTo({ top, behavior: 'instant' });
      });
    }
  }, [tab]);

  return (
    <main className="cr-page">
      <div className="cr-hero-match">
        <PageHero
          image="assets/local/client-resources/hero-two-women-contract.webp"
          eyebrow="Client Resources"
          title="Everything you need"
          titleAccent="to serve clients well."
          subtitle="Downloads, current rates, glossary, and product comparisons — all in one place. Designed to help you serve clients faster."
        />
      </div>

      <TabNav active={activeSection} items={NAV_ITEMS} />

      {SCROLL_SECTIONS.map(({ id }) => (
        <div key={id} id={id} style={{ background: SECTION_BG[id] }}>
          <div className="ov-container">
            {id === 'downloads'    && <DownloadsTab />}
            {id === 'comparisons'  && <ComparisonsTab />}
            {id === 'glossary'     && <GlossaryTab />}
            {id === 'case-studies' && <CaseStudiesSection />}
          </div>
        </div>
      ))}

      <section className="ov-section" style={{ background: "var(--ov-surface-tint)" }}>
        <div className="ov-container">
          <CTABanner
            eyebrow="Need Help?"
            title="Our sales team is ready"
            titleAccent="to support your next case."
            body="Questions about rates, applications, or product suitability? A dedicated Oceanview representative can walk you through the details."
            cta="Contact Sales"
            headingStyle={{ fontSize: "clamp(28px, 3vw, 43.2px)", lineHeight: 1.1 }}
            onClick={() => { window.location.hash = 'contact'; }}
          />
        </div>
      </section>
    </main>
  );
}
