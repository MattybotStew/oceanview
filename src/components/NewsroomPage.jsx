import { useState, useMemo } from 'react'
import { PillNavy, PillGhost } from './Buttons.jsx'
import PageHero from './PageHero.jsx'
import CTABanner from './CTABanner.jsx'

const TABS = [
  { id: 'all',               label: 'All' },
  { id: 'downloads',         label: 'Downloads', route: 'brochures' },
  { id: 'press-releases',    label: 'Press Releases' },
  { id: 'compliance-corner', label: 'Compliance Corner' },
  { id: 'rate-updates',      label: 'Rate Updates', route: 'rates' },
  { id: 'product-news',      label: 'Product News' },
];
const VALID_TABS = TABS.filter(t => !t.route).map(t => t.id);

function getTabFromHash() {
  const hash = window.location.hash;
  const match = hash.match(/[?&]tab=([^&]+)/);
  return match ? match[1] : null;
}

const ARTICLES = [
  {
    category: "Press Releases",
    title: "Oceanview Named Title Sponsor of the 2026 Oceanview USA Pickleball National Championships",
    date: "May 12, 2026",
    body: "Oceanview Life and Annuity Company is proud to be the Title Sponsor of the 2026 USA Pickleball National Championships. Through this partnership, Oceanview is supporting one of the country’s fastest-growing sports and a championship event that brings together athletes, fans, and families from across the nation. Pickleball’s spirit of connection, […]",
    route: 'press-release-pickleball-2026',
  },
  {
    category: "Press Releases",
    title: "Oceanview Life and Annuity Company Appoints Troy Glover as EVP of Operations",
    date: "October 29, 2024",
    body: "Industry veteran brings extensive experience in third-party governance, risk management, and operational innovation October 29, 2024 09:00 AM Eastern Daylight Time DENVER–(BUSINESS WIRE)–Oceanview Life and Annuity Company (“Oceanview” or the “Company”), a leader in innovative retirement solutions, today announced the appointment of Troy E. Glover as EVP of Operations, effective […]",
    route: 'leadership',
  },
  {
    category: "Product News",
    title: "Innovative Topsider Fixed Indexed Annuity Launched by Oceanview Life and Annuity Company and Simplicity Group",
    date: "September 12, 2024",
    body: "Business Wire 12 September 2024 New product offers enhanced growth potential with principal protection Available exclusively through Simplicity Group’s extensive network of financial professionals Oceanview Life and Annuity Company, a leader in innovative retirement solutions, and Simplicity Group (“Simplicity”), a leading financial products distribution company, today announced the launch of […]",
    route: 'topsider',
  },
  {
    category: "Press Releases",
    title: "Oceanview Life Names James Ryan Executive Vice President of Marketing",
    date: "July 21, 2022",
    body: "Oceanview Life and Annuity Company (“Oceanview Life”), an insurance company, today announced that James Ryan has been appointed Executive Vice President of Marketing, effective July 11, 2022. Mr. Ryan will be responsible for Oceanview’s marketing function while also playing a key role in business development and relationship management activities. He will be based in Phoenix, Arizona.",
    route: 'leadership',
  },
];

const APP_PACKETS = [
  { name: "MYGA Application Packet", desc: "Includes application, suitability questionnaire, rate agreement." },
  { name: "FIA Application Packet",  desc: "Indexed annuity application & index disclosures." },
];

const CATEGORY_FILTER_MAP = {
  "all": null,
  "press-releases": "Press Releases",
  "compliance-corner": "Compliance Corner",
  "product-news": "Product News",
};

const S = {
  tabNavOuter: { background: '#fff', position: 'sticky', top: 'var(--ov-header-h, 72px)', zIndex: 50, boxShadow: '0 1px 0 #e8e5e5' },
  tabRow:      { display: 'flex', borderBottom: '1px solid #e8e5e5', overflowX: 'auto', WebkitOverflowScrolling: 'touch' },
  tab:         { flex: '1 0 0', minWidth: 140, height: 51, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 24px', border: 'none', borderRight: '1px solid #e8e5e5', fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 13, color: '#001F54', background: 'none', whiteSpace: 'nowrap', cursor: 'pointer', transition: 'background .15s', letterSpacing: '.01em' },
  tabActive:   { background: 'rgba(226,241,242,0.6)' },
  tabInactive: { background: 'transparent' },
  searchWrap:  { padding: "28px 0 0" },
  searchInput: {
    width: "100%", boxSizing: "border-box",
    fontFamily: "var(--ov-ff-sans)", fontSize: 14, color: "#212529",
    padding: "12px 16px", border: "1px solid rgba(13,31,78,0.15)",
    borderRadius: 8, outline: "none", background: "#fff",
  },
  articleList: { padding: "32px 0 64px" },
  article:     { borderTop: "1px solid rgba(13,31,78,0.10)", padding: "36px 0" },
  catRow:      { display: "flex", alignItems: "center", gap: 6, marginBottom: 10 },
  catLine:     { width: 14, height: 1, background: "#2494C1", flexShrink: 0 },
  cat:         { fontFamily: "var(--ov-ff-sans)", fontWeight: 600, fontSize: 10, letterSpacing: "1.2px", textTransform: "uppercase", color: "#2494C1" },
  date:        { fontFamily: "var(--ov-ff-sans)", fontSize: 13, color: "#9CA3AF", marginBottom: 10 },
  articleTitle:{ fontFamily: "var(--ov-ff-display)", fontWeight: 400, fontSize: "clamp(26px, 3vw, 43.2px)", color: "#0D1F4E", margin: "0 0 14px", letterSpacing: "-0.02em", lineHeight: 1.1 },
  articleBody: { fontFamily: "var(--ov-ff-sans)", fontSize: 15, color: "#4A5568", lineHeight: 1.68, margin: "0 0 22px", maxWidth: "74ch" },
  btnRow:      { display: "flex", gap: 10, flexWrap: "wrap" },
  pagination:  { display: "flex", justifyContent: "center", gap: 16, padding: "28px 0 64px", borderTop: "1px solid rgba(13,31,78,0.10)" },
  pageBtn:     { fontFamily: "var(--ov-ff-sans)", fontSize: 13, fontWeight: 600, color: "#233D7C", background: "#fff", border: "1px solid rgba(13,31,78,0.20)", borderRadius: 99, padding: "8px 20px", cursor: "pointer" },
  h2:          { fontFamily: "var(--ov-ff-display)", fontWeight: 400, fontSize: "clamp(28px, 3vw, 43.2px)", color: "#0D1F4E", letterSpacing: "-0.02em", lineHeight: 1.1, margin: "0 0 12px" },
  h3:          { fontFamily: "var(--ov-ff-display)", fontWeight: 400, fontSize: 20, color: "#0D1F4E", letterSpacing: "-0.015em", lineHeight: 1.16, margin: "0 0 8px" },
};

function Article({ category, title, date, body, route }) {
  return (
    <div style={S.article}>
      <div style={S.catRow}>
        <div style={S.catLine} />
        <span style={S.cat}>{category}</span>
      </div>
      <div style={S.date}>{date}</div>
      <h2 style={S.articleTitle}>{title}</h2>
      <p style={S.articleBody}>{body}</p>
      <div style={S.btnRow}>
        <PillNavy onClick={() => { window.location.hash = route || 'newsroom'; }}>Read more</PillNavy>
      </div>
    </div>
  );
}

export default function NewsroomPage() {
  const initialTab = getTabFromHash();
  const [activeTab, setActiveTab] = useState(initialTab && VALID_TABS.includes(initialTab) ? initialTab : 'all');
  const [query, setQuery] = useState("");

  const handleTabClick = (t) => {
    if (t.route) {
      window.location.hash = t.route;
      return;
    }
    setActiveTab(t.id);
    history.replaceState(null, '', `${window.location.pathname}#newsroom?tab=${t.id}`);
  };

  const filtered = useMemo(() => {
    let results = ARTICLES;
    const catFilter = CATEGORY_FILTER_MAP[activeTab];
    if (catFilter) results = results.filter(a => a.category === catFilter);
    if (query.trim()) {
      const q = query.toLowerCase();
      results = results.filter(a =>
        a.title.toLowerCase().includes(q) || a.body.toLowerCase().includes(q)
      );
    }
    return results;
  }, [activeTab, query]);

  return (
    <main style={{ background: "#fff" }}>
      <div className="newsroom-hero-match">
        <PageHero
          image="assets/local/newsroom/hero-newsroom.jpg"
          eyebrow="Newsroom"
          title="News Room"
          subtitle="The latest press releases, compliance guidance, and product announcements from Oceanview Life and Annuity Company."
        />
      </div>

      <div style={S.tabNavOuter}>
        <div className="ov-container">
          <div role="tablist" aria-label="Newsroom categories" style={S.tabRow}>
            {TABS.map((t, i) => (
              <button
                key={t.id}
                role="tab"
                id={`newsroom-tab-${t.id}`}
                aria-selected={!t.route && activeTab === t.id}
                aria-controls="newsroom-tabpanel"
                className="ov-contact-tab"
                style={{ ...S.tab, ...(!t.route && activeTab === t.id ? S.tabActive : S.tabInactive) }}
                tabIndex={!t.route && activeTab === t.id ? 0 : -1}
                onClick={() => handleTabClick(t)}
                onKeyDown={(e) => {
                  let next = null;
                  if (e.key === 'ArrowRight') next = (i + 1) % TABS.length;
                  else if (e.key === 'ArrowLeft') next = (i - 1 + TABS.length) % TABS.length;
                  else if (e.key === 'Home') next = 0;
                  else if (e.key === 'End') next = TABS.length - 1;
                  else return;
                  e.preventDefault();
                  document.getElementById(`newsroom-tab-${TABS[next].id}`)?.focus();
                }}
                onMouseEnter={e => { if (t.route || activeTab !== t.id) e.currentTarget.style.background = 'rgba(226,241,242,0.35)' }}
                onMouseLeave={e => { if (t.route || activeTab !== t.id) e.currentTarget.style.background = 'transparent' }}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="ov-container">
        <div style={S.searchWrap}>
          <input
            type="text"
            aria-label="Search newsroom"
            style={S.searchInput}
            placeholder="Search newsroom…"
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
        </div>

        <div id="newsroom-tabpanel" style={S.articleList}>
          {filtered.length > 0
            ? filtered.map((a, i) => <Article key={i} {...a} />)
            : (
              <div style={{ padding: "48px 0", color: "#9CA3AF", fontFamily: "var(--ov-ff-sans)", fontSize: 15 }}>
                No results found.
              </div>
            )
          }
        </div>

        <div style={S.pagination}>
          <button type="button" style={S.pageBtn}>Older Posts →</button>
        </div>
      </div>

      <section className="ov-section" style={{ background: 'var(--ov-surface-tint)' }}>
        <div className="ov-container">
          <p style={{ fontFamily: 'var(--ov-ff-sans)', fontWeight: 600, fontSize: 10, letterSpacing: '1.2px', textTransform: 'uppercase', color: '#2494C1', margin: '0 0 8px' }}>From Client Resources</p>
          <h2 style={S.h2}>Compliance Corner</h2>
          <p style={{ fontFamily: 'var(--ov-ff-sans)', fontSize: 15, color: '#4A5568', lineHeight: 1.65, margin: '0 0 20px', maxWidth: '62ch' }}>
            Check out the latest compliance news articles and updates in our Compliance Corner
          </p>
          <PillNavy onClick={() => { window.location.hash = 'compliance-corner'; }}>
            Open Compliance Corner
          </PillNavy>

          <div style={{ height: 1, background: 'rgba(13,31,78,.10)', margin: '48px 0 40px' }} />

          <h2 style={{ ...S.h2, marginBottom: 24 }}>Applications (MYGA / FIA Packets)</h2>
          <div className="cr-two-col">
            {APP_PACKETS.map(p => (
              <div key={p.name} style={{ background: '#fff', borderRadius: 14, padding: '24px 22px 20px', display: 'flex', flexDirection: 'column', gap: 12, border: '1px solid rgba(13,31,78,.08)' }}>
                <div style={{ flex: 1 }}>
                  <h3 style={S.h3}>{p.name}</h3>
                  <p style={{ fontFamily: 'var(--ov-ff-sans)', fontSize: 14.5, color: '#4A5568', lineHeight: 1.5, margin: 0 }}>{p.desc}</p>
                </div>
                <PillGhost onClick={() => { window.location.hash = 'brochures'; }} style={{ alignSelf: 'flex-start', marginTop: 8 }}>
                  View Application Packets
                </PillGhost>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ov-section" style={{ background: '#fff' }}>
        <div className="ov-container">
          <CTABanner
            eyebrow="Stay Connected"
            title="Questions about Oceanview"
            titleAccent="news or announcements?"
            body="Reach our communications team directly for press inquiries, rate announcements, or partnership questions."
            cta="Contact Us"
            headingStyle={{ fontSize: "clamp(28px, 3vw, 43.2px)", lineHeight: 1.1 }}
            onClick={() => { window.location.hash = 'contact'; }}
          />
        </div>
      </section>
    </main>
  );
}
