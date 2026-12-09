// ProductsPage.jsx — Products catalog
import { useState, useEffect, useRef } from 'react'
import PageHero from './PageHero.jsx'
import CTABanner from './CTABanner.jsx'
import { TextLink } from './Buttons.jsx'
import { Eyebrow } from './common.jsx'

const PS = {
  // ── Two-level sticky nav ───────────────────────────────────────────────────
  navOuter:     { marginTop: 40, background: "#fff", position: "sticky", top: "var(--ov-header-h, 72px)", zIndex: 50, boxShadow: "0 1px 0 #e8e5e5" },
  catRow:       { display: "flex", overflowX: "auto", WebkitOverflowScrolling: "touch", scrollbarWidth: "none" },
  catTab:       { flex: "1 0 0", minWidth: 160, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, padding: "14px 12px 15px", textDecoration: "none", transition: "border-color .15s, background .15s", border: 0, background: "transparent", cursor: "pointer" },
  catTabActive: { borderBottom: "3px solid var(--ov-teal-600)", paddingBottom: 12, background: "rgba(36,148,193,0.08)" },
  catTabInact:  { borderBottom: "1px solid #e8e5e5" },
  catLabel:     { fontFamily: "var(--ov-ff-display)", fontWeight: 800, fontSize: "clamp(11px,1vw,13px)", letterSpacing: ".04em", textTransform: "uppercase", color: "var(--ov-navy-600)", textAlign: "center", lineHeight: 1.1, whiteSpace: "nowrap" },
  catSub:       { fontFamily: "var(--ov-ff-sans)", fontWeight: 400, fontSize: "clamp(11px,.9vw,13px)", color: "var(--ov-grey-600)", textAlign: "center", lineHeight: 1.2, whiteSpace: "nowrap" },
  prdRow:       { display: "flex", borderBottom: "1px solid #e8e5e5", overflowX: "auto", WebkitOverflowScrolling: "touch", scrollbarWidth: "none", position: "relative" },
  prdTab:       { flex: "1 0 0", minWidth: 100, height: 51, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 24px", borderRight: "1px solid #e8e5e5", fontFamily: "var(--ov-ff-sans)", fontWeight: 600, fontSize: 13, color: "var(--ov-navy-1000)", textDecoration: "none", whiteSpace: "nowrap", transition: "background .15s, border-color .15s", border: 0, background: "transparent", cursor: "pointer" },
  prdTabActive: { background: "rgba(36,148,193,0.12)", borderBottom: "3px solid var(--ov-teal-600)" },
  prdTabInact:  { background: "transparent", borderBottom: "3px solid transparent" },

  // ── Shared section styles ──────────────────────────────────────────────────
  sectionWhite: { background: "#fff" },
  sectionTint:  { background: "var(--ov-surface-tint)" },
  sectionDark:  { background: "var(--ov-navy-1000)" },

  // ── Intro row ──────────────────────────────────────────────────────────────
  introRow:  { display: "flex", flexDirection: "column", gap: 32, alignItems: "flex-start" },
  introImg:  { width: "100%", aspectRatio: "1 / 1", borderRadius: 20, objectFit: "cover", objectPosition: "center top", display: "block", flexShrink: 0 },
  introText: { display: "flex", flexDirection: "column", gap: 20, flex: 1 },

  h2:      { fontFamily: "var(--ov-ff-display)", fontWeight: 400, fontSize: "clamp(26px, 3vw, 40px)", color: "var(--ov-navy-900)", letterSpacing: "-0.025em", lineHeight: 1.12, margin: 0 },
  h2Dark:  { color: "var(--ov-surface-tint-2)" },
  body:    { fontFamily: '"Manrope", "PP Mori", "DM Sans", Inter, system-ui, sans-serif', fontSize: 14, color: "rgb(55, 65, 81)", lineHeight: 1.65, margin: 0 },
  bodyDark:{ fontFamily: '"Manrope", "PP Mori", "DM Sans", Inter, system-ui, sans-serif', fontSize: 14, color: "rgba(242,252,255,.65)", lineHeight: 1.65, margin: 0 },

  // ── Product cards ──────────────────────────────────────────────────────────
  cardsGrid:   { display: "flex", flexDirection: "column", gap: 24 },
  card:        { background: "#fff", border: "1px solid var(--ov-border-soft)", borderRadius: 16, padding: "28px 32px 32px", display: "flex", flexDirection: "column", gap: 16, boxShadow: "0 2px 12px rgba(13,31,78,.04)", height: "100%", boxSizing: "border-box" },
  cardHeader:  { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, flexWrap: "wrap" },
  cardEyebrow: { fontFamily: "var(--ov-ff-sans)", fontWeight: 600, fontSize: 10, letterSpacing: "1.2px", textTransform: "uppercase", color: "var(--ov-teal-600)", marginBottom: 8 },
  cardH3:      { fontFamily: "var(--ov-ff-display)", fontWeight: 400, fontSize: "clamp(18px, 1.8vw, 22px)", color: "var(--ov-navy-900)", letterSpacing: "-0.015em", lineHeight: 1.2, margin: 0, marginBottom: 8.8 },
  cardBody:    { fontFamily: "var(--ov-ff-sans)", fontSize: 14, color: "var(--ov-grey-600)", lineHeight: 1.65, margin: 0, marginBottom: 14, flex: 1 },
  rateBadge:   { background: "var(--ov-surface-tint)", border: "1px solid var(--ov-border-soft)", borderRadius: 10, padding: "clamp(6px, 1vw, 10px) clamp(10px, 2vw, 14px)", flexShrink: 0, textAlign: "right", display: "flex", flexDirection: "column", gap: 2 },
  rateBadgeVal:{ fontFamily: "var(--ov-ff-display)", fontWeight: 400, fontSize: 22, color: "var(--ov-teal-600)", lineHeight: 1 },
  rateBadgeLbl:{ fontFamily: "var(--ov-ff-sans)", fontSize: "clamp(9px, 1vw, 11px)", color: "var(--ov-grey-600)", whiteSpace: "nowrap" },
  cardBullets: { background: "rgba(36,148,193,.08)", borderRadius: 10, padding: "14px 18px" },
  cbLabel:     { fontFamily: "var(--ov-ff-sans)", fontWeight: 600, fontSize: 10, letterSpacing: "1.2px", textTransform: "uppercase", color: "var(--ov-teal-600)", lineHeight: "16px", marginBottom: 10 },
  cbItem:      { display: "flex", gap: 8, alignItems: "flex-start", padding: "6px 0 8px", borderTop: "1px solid rgba(36,148,193,.10)" },
  cbText:      { fontFamily: "var(--ov-ff-sans)", fontSize: 13, color: "var(--ov-grey-600)", lineHeight: 1.5, margin: 0 },
};

const CHECK = (
  <svg width="8" height="9" viewBox="0 0 8 9" fill="none" style={{ flexShrink: 0, marginTop: 3 }}>
    <path d="M1 4.5L3 6.5L7 2.5" stroke="#2494C1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Clean inline feature list — replaces the card-within-a-card
function FeatureList({ features, dark }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
      {features.map((f, i) => (
        <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "10px 0", borderTop: i > 0 ? `1px solid ${dark ? "rgba(255,255,255,.08)" : "rgba(36,148,193,.12)"}` : "none" }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0, marginTop: 2 }}>
            <circle cx="7" cy="7" r="6.5" stroke={dark ? "var(--ov-teal-400)" : "var(--ov-teal-600)"} strokeOpacity={dark ? "0.6" : "0.4"}/>
            <path d="M4.5 7L6.5 9L9.5 5" stroke={dark ? "var(--ov-teal-400)" : "var(--ov-teal-600)"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span style={{ fontFamily: "var(--ov-ff-sans)", fontSize: 14, lineHeight: 1.6, color: dark ? "rgba(242,252,255,.72)" : "var(--ov-grey-600)" }}>{f}</span>
        </div>
      ))}
    </div>
  );
}

function ProductCard({ eyebrow, heading, body, bullets, label, linkText = "Learn more", rate, rateTerm, href, dark, tint }) {
  const cardOverride = dark
    ? { background: 'rgba(255,255,255,.05)', border: '1px solid rgba(255,255,255,.08)', boxShadow: 'none' }
    : tint
    ? { background: 'rgba(36,148,193,0.08)', border: '1px solid rgba(36,148,193,.15)', boxShadow: 'none' }
    : {};
  return (
    <div style={{ ...PS.card, ...cardOverride }}>
      <div style={PS.cardHeader}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ ...PS.cardEyebrow, ...(dark && { color: '#71BABF' }) }}>{eyebrow}</div>
          <h3 style={{ ...PS.cardH3, ...(dark && { color: 'var(--ov-surface-tint-2)' }) }}>{heading}</h3>
        </div>
        {rate ? (
          <div style={{ ...PS.rateBadge, ...(dark && { background: 'rgba(255,255,255,.08)', border: '1px solid rgba(255,255,255,.12)' }) }}>
            <div style={{ ...PS.rateBadgeVal, ...(dark && { color: '#71BABF' }) }}>{rate}</div>
            <div style={{ ...PS.rateBadgeLbl, ...(dark && { color: 'rgb(55, 65, 81)' }) }}>{rateTerm}</div>
          </div>
        ) : (
          // Invisible spacer to maintain consistent layout when badge is absent
          <div style={{ width: 80, height: 60, flexShrink: 0 }} />
        )}
      </div>
      <p style={{ ...PS.cardBody, ...(dark && { color: 'rgba(242,252,255,.68)' }) }}>{body}</p>
      <div style={{ ...PS.cardBullets, ...(dark && { background: 'rgba(255,255,255,.06)' }) }}>
        {label && <div style={{ ...PS.cbLabel, ...(dark && { color: '#71BABF' }) }}>{label}</div>}
        {bullets.map((b, i) => (
          <div key={i} style={{ ...PS.cbItem, ...(dark && { borderTop: '1px solid rgba(255,255,255,.08)' }) }}>
            {CHECK}<p style={{ ...PS.cbText, ...(dark && { color: 'rgba(242,252,255,.68)' }) }}>{b}</p>
          </div>
        ))}
      </div>
      {href && <TextLink
        style={{ marginTop: "auto", paddingTop: 8, fontSize: 13 }}
        color={dark ? '#70BABF' : undefined}
        onClick={() => { window.location.hash = href.replace('#',''); window.scrollTo({top:0,behavior:'instant'}); }}
      >{linkText}</TextLink>}
    </div>
  );
}

// ── Data ─────────────────────────────────────────────────────────────────────

const CAT1_FEATURES = [
  "Guaranteed interest rates for defined periods, depending on the product",
  "Predictable, tax-deferred accumulation with no market exposure",
  "Straightforward structure — know exactly what to expect",
];
const CAT2_FEATURES = [
  "Guaranteed interest during the initial crediting period",
  "Built-in flexibility to adjust your approach as goals evolve",
  "Clear, defined structure with options for the future",
];

const PRODUCTS = {
  harbourviewMYGA: {
    href: "#harbourview-myga",
    eyebrow: "Harbourview MYGA", rate: "6.10% High Band", rateTerm: "5-Year Guaranteed",
    heading: "Guaranteed interest with straightforward accumulation",
    body: "A fixed annuity designed for individuals seeking predictable growth through a guaranteed interest rate over a defined period — with no exposure to market volatility.",
    bullets: ["Value predictable growth with a guaranteed interest rate", "Prefer a simple, clearly defined accumulation approach", "Are seeking stability as part of a broader retirement strategy", "Want to limit exposure to market-related variability"],
    linkText: "Learn more",
  },
  currentRate: {
    href: "#current-rate-fia",
    eyebrow: "CurrentRate MYGA", rate: "7.15%", rateTerm: "First-Year Guaranteed Rate | 5-Year Contract",
    heading: "A clear path to predictable, guaranteed growth",
    body: "Designed with a floating rate interest-crediting approach designed to stay aligned with changing interest rate conditions over time.",
    label: "Ideal for individuals who are seeking principal protection and tax-deferred growth",
    bullets: ["Are looking for straightforward, guaranteed growth over a set term", "Prioritize clarity and consistency in their retirement planning", "Prefer a fixed interest structure with clearly defined outcomes", "Want an easy-to-understand accumulation solution"],
    linkText: "Learn More",
  },
  skyHarbourviewMYGA: {
    href: "#sky-harbourview-myga",
    eyebrow: "Sky Harbourview MYGA", rate: null, rateTerm: null,
    heading: "Guaranteed yield with tax-deferred growth and a built-in death benefit",
    body: "A Multi-Year Guaranteed Annuity that provides a guaranteed rate of return over a set period — with full principal protection, tax-deferred growth, and a death benefit for your beneficiaries included at no extra cost.",
    bullets: ["Want guaranteed returns with no market exposure", "Value the security of a death benefit for beneficiaries", "Prefer tax-deferred growth over a set accumulation period", "Are looking for predictable, clearly defined growth outcomes"],
    linkText: "Learn more",
  },
  harbourviewFIA: {
    href: "#harbourview-fia",
    eyebrow: "Harbourview FIA", rate: "8.50% 7-Year", rateTerm: "S&P 500 Anual Point-to-Point w/ Cap",
    heading: "Balanced growth potential with principal protection",
    body: "Offers the opportunity for interest credits based on the performance of a market index, while providing protection of principal from market downturns.",
    bullets: ["Are seeking growth potential linked to a market index", "Value protection of principal from market downturns", "Prefer a balanced, long-term accumulation approach", "Want multiple crediting options within a structured framework", "Want guaranteed interest during an initial period"],
    linkText: "Learn more",
  },
  capLock: {
    href: "#caplock",
    eyebrow: "CapLock FIA", rate: "9.60% 5-Year Guarantee*", rateTerm: "S&P 500 Annual Point-to-Point with Cap Guarantee*",
    heading: "Guaranteed growth today with flexibility for the future",
    body: "The Oceanview CapLock Fixed Indexed Annuity provides a clear, straightforward way to plan for long-term accumulation with confidence.",
    label: "Ideal for individuals who are looking for a simple, predictable accumulation path that supports long-term retirement planning.",
    bullets: ["May want flexibility to adjust their growth approach in the future", "Prefer starting with a fixed strategy while keeping options open", "Are planning for retirement in an evolving market environment"],
    linkText: "Learn More",
  },
};

const CATEGORIES = [
  { id: "fixed-annuities", label: "Fixed Annuities",         sub: "Predictable growth · guaranteed interest", href: "#prd-cat-fixed-annuities" },
  { id: "fixed-indexed",   label: "Fixed Indexed Annuities", sub: "Guaranteed today · growth potential",      href: "#prd-cat-fixed-indexed" },
];

const SCROLL_MARGIN = "240px";
const SCROLL_MARGIN_FILTER = "200px";

// How long the scroll-spy stays quiet after an explicit tab click, so the
// smooth scroll it triggers can't override the user's selection.
const SPY_LOCK_MS = 900;

const NAV_PRODUCTS = [
  { label: "Harbourview MYGA",       href: "#prd-harbourview-myga",     cat: "fixed-annuities" },
  { label: "Sky Harbourview MYGA",   href: "#prd-sky-harbourview-myga", cat: "fixed-annuities" },
  { label: "CurrentRate MYGA",       href: "#prd-current-rate",         cat: "fixed-annuities" },
  { label: "Harbourview FIA",        href: "#prd-harbourview-fia",      cat: "fixed-indexed" },
  { label: "CapLock",                href: "#prd-caplock",              cat: "fixed-indexed" },
];

const FILTER_NAV = {
  // Desktop: full-width pills — each category fills an equal third of the row,
  // so the three labels read across the full container width.
  chipRow: {
    display: "flex",
    gap: 8,
    padding: "16px 0 15px",
    borderBottom: "1px solid #e8e5e5",
  },
  chipSub: {
    display: "block",
    fontWeight: 400,
    fontSize: 12.96,
    lineHeight: 1.2,
    color: "rgba(51,51,51,0.7)",
    textTransform: "none",
    marginTop: 2,
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  chip: {
    flex: "1 1 0",
    minWidth: 0,
    padding: "9px 20px",
    borderRadius: 999,
    border: "1px solid var(--ov-border-soft)",
    background: "#fff",
    fontFamily: "var(--ov-ff-sans)",
    fontWeight: 600,
    fontSize: 13,
    textTransform: "uppercase",
    color: "#001F54",
    cursor: "pointer",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    textAlign: "center",
    transition: "all .15s",
  },
  chipOn: {
    border: "1px solid var(--ov-teal-600)",
    background: "rgba(36,148,193,0.12)",
    color: "#001F54",
  },
  // Mobile: full-width category picker (avoids crushed 3-col labels)
  pickerWrap: {
    position: "relative",
    borderBottom: "1px solid #e8e5e5",
  },
  pickerBtn: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    padding: "14px 4px",
    border: 0,
    background: "transparent",
    cursor: "pointer",
    textAlign: "left",
  },
  pickerLabel: {
    fontFamily: "var(--ov-ff-sans)",
    fontWeight: 400,
    fontSize: 11,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    color: "var(--ov-grey-600)",
    marginBottom: 2,
  },
  pickerValue: {
    fontFamily: "var(--ov-ff-sans)",
    fontWeight: 600,
    fontSize: 15,
    color: "#001F54",
    lineHeight: 1.3,
  },
  pickerMenu: {
    position: "absolute",
    left: 0,
    right: 0,
    top: "100%",
    zIndex: 60,
    background: "#fff",
    border: "1px solid var(--ov-border-soft)",
    borderRadius: 12,
    boxShadow: "0 8px 24px rgba(13,31,78,.12)",
    padding: 6,
    marginTop: 4,
  },
  pickerOption: {
    width: "100%",
    display: "block",
    padding: "12px 14px",
    border: 0,
    borderRadius: 8,
    background: "transparent",
    fontFamily: "var(--ov-ff-sans)",
    fontWeight: 600,
    fontSize: 14,
    color: "var(--ov-navy-1000)",
    cursor: "pointer",
    textAlign: "left",
    lineHeight: 1.35,
  },
  pickerOptionOn: {
    background: "rgba(36,148,193,0.12)",
    color: "#001F54",
  },
  // Mobile product row: content-sized tabs that scroll (never crush labels)
  prdRowMobile: {
    display: "flex",
    overflowX: "auto",
    WebkitOverflowScrolling: "touch",
    scrollbarWidth: "none",
    borderBottom: "1px solid #e8e5e5",
    scrollSnapType: "x proximity",
    gap: 0,
  },
  prdTabMobile: {
    flex: "1 0 auto",
    height: 48,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "0 18px",
    border: 0,
    borderRight: "1px solid #e8e5e5",
    borderBottom: "3px solid transparent",
    background: "transparent",
    fontFamily: "var(--ov-ff-sans)",
    fontWeight: 600,
    fontSize: 13,
    color: "var(--ov-navy-1000)",
    cursor: "pointer",
    whiteSpace: "nowrap",
    scrollSnapAlign: "start",
    transition: "background .15s, border-color .15s",
  },
  prdTabMobileOn: {
    background: "rgba(36,148,193,0.12)",
    borderBottomColor: "var(--ov-teal-600)",
  },
};

function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

// ── Page ─────────────────────────────────────────────────────────────────────
/** @param {{ navVariant?: 'default' | 'parent-filter' }} props */
export default function ProductsPage({ navVariant = "default" }) {
  const isFilter = navVariant === "parent-filter";
  const [activeProduct, setActiveProduct] = useState("prd-harbourview-myga");
  const activeCategory = NAV_PRODUCTS.find(p => p.href === `#${activeProduct}`)?.cat ?? "fixed-annuities";
  const [filterCat, setFilterCat] = useState("fixed-annuities");
  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth < 900 : false);
  const [catMenuOpen, setCatMenuOpen] = useState(false);
  const productTabRefs = useRef({});
  const productRowRef = useRef(null);
  const pickerRef = useRef(null);
  const spyLockRef = useRef(0);

  // Detect mobile viewport
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 900;
      setIsMobile(mobile);
      if (!mobile) setCatMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Close category menu on outside tap / Escape
  useEffect(() => {
    if (!catMenuOpen) return;
    const onPointer = (e) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target)) setCatMenuOpen(false);
    };
    const onKey = (e) => { if (e.key === "Escape") setCatMenuOpen(false); };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [catMenuOpen]);

  // Adjust scroll margin based on viewport + sticky nav stack
  const scrollMargin = isMobile
    ? (isFilter ? "200px" : "160px")
    : (isFilter ? "200px" : "240px");

  // Improved intersection observer for scroll-spy
  useEffect(() => {
    const ids = NAV_PRODUCTS.map(p => p.href.slice(1));
    const observers = ids.map(id => {
      const el = document.getElementById(id);
      if (!el) return null;
      // Mobile: -10% to -80%; Desktop: -30% to -60%
      const rootMargin = isMobile ? "-10% 0px -80% 0px" : "-30% 0px -60% 0px";
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          // Ignore the spy while a click-driven scroll is in flight, otherwise
          // products passed mid-scroll can steal the selection from the user.
          if (Date.now() - spyLockRef.current < SPY_LOCK_MS) return;
          setActiveProduct(id);
          const cat = NAV_PRODUCTS.find(p => p.href === `#${id}`)?.cat;
          if (cat) setFilterCat(cat);
        },
        { rootMargin, threshold: 0 }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach(o => o?.disconnect());
  }, [isMobile, isFilter]);

  // Keep the active product tab visible in the horizontal scroller
  useEffect(() => {
    if (!isFilter) return;
    const btn = productTabRefs.current[activeProduct];
    if (btn && typeof btn.scrollIntoView === "function") {
      btn.scrollIntoView({ behavior: "smooth", inline: "nearest", block: "nearest" });
    }
  }, [activeProduct, filterCat, isFilter, isMobile]);

  const filteredProducts = isFilter
    ? NAV_PRODUCTS.filter(p => p.cat === filterCat)
    : NAV_PRODUCTS;

  const handleCategoryClick = (catId) => {
    spyLockRef.current = Date.now();
    setFilterCat(catId);
    setCatMenuOpen(false);
    const firstProduct = NAV_PRODUCTS.find(p => p.cat === catId);
    if (firstProduct) {
      setActiveProduct(firstProduct.href.slice(1));
      setTimeout(() => scrollToId(firstProduct.href.slice(1)), 0);
    }
  };

  const handleProductClick = (href) => {
    spyLockRef.current = Date.now();
    setActiveProduct(href.slice(1));
    scrollToId(href.slice(1));
  };

  return (
    <main>
      <PageHero
        image="assets/products-hero-dock-couple.webp"
        eyebrow="Our Products"
        title="Annuities designed to"
        titleAccent="protect and grow your savings."
        subtitle="Explore our full lineup of fixed and fixed-indexed annuities — principal protection from market-related losses, competitive rates, and long-term growth potential, subject to contract terms"
        ctaPrimary="Compare Products"
        onPrimary={() => scrollToId('prd-cat-fixed-annuities')}
      />

      {isFilter ? (
        <nav style={PS.navOuter} className="prd-filter-nav" aria-label="Products">
          <div className="ov-container">
            {isMobile ? (
              /* Mobile: full-width category picker + scrollable product tabs */
              <div ref={pickerRef} style={FILTER_NAV.pickerWrap} className="prd-filter-picker">
                <button
                  type="button"
                  style={FILTER_NAV.pickerBtn}
                  aria-haspopup="listbox"
                  aria-expanded={catMenuOpen}
                  aria-label="Product category"
                  onClick={() => setCatMenuOpen(o => !o)}
                >
                  <span>
                    <div style={FILTER_NAV.pickerLabel}>Category</div>
                    <div style={FILTER_NAV.pickerValue}>
                      {CATEGORIES.find(c => c.id === filterCat)?.label}
                    </div>
                  </span>
                  <svg width="12" height="8" viewBox="0 0 12 8" fill="none" aria-hidden="true" style={{ flexShrink: 0, transform: catMenuOpen ? "rotate(180deg)" : "none", transition: "transform .15s" }}>
                    <path d="M1 1.5L6 6.5L11 1.5" stroke="var(--ov-navy-900)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
                {catMenuOpen && (
                  <div style={FILTER_NAV.pickerMenu} role="listbox" aria-label="Product categories">
                    {CATEGORIES.map(cat => {
                      const on = cat.id === filterCat;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          role="option"
                          aria-selected={on}
                          style={{ ...FILTER_NAV.pickerOption, ...(on ? FILTER_NAV.pickerOptionOn : {}) }}
                          onClick={() => handleCategoryClick(cat.id)}
                        >
                          {cat.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              /* Desktop: full-width pills (equal thirds) */
              <div style={FILTER_NAV.chipRow} className="prd-filter-chips" role="tablist" aria-label="Product categories">
                {CATEGORIES.map(cat => {
                  const on = cat.id === filterCat;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={on}
                      style={{ ...FILTER_NAV.chip, ...(on ? FILTER_NAV.chipOn : {}) }}
                      onClick={() => handleCategoryClick(cat.id)}
                    >
                      {cat.label}
                      <span style={FILTER_NAV.chipSub}>{cat.sub}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Product tabs (filtered) — content-sized on mobile so labels never crush.
                Fade lives on the non-scrolling wrapper so it stays pinned to the edge. */}
            <div className={isMobile ? "prd-filter-products-wrap prd-filter-products-wrap--fade" : undefined}>
              <div
                ref={productRowRef}
                style={isMobile ? FILTER_NAV.prdRowMobile : PS.prdRow}
                className={isMobile ? "prd-filter-products prd-filter-products--scroll" : "prd-filter-products"}
              >
                {filteredProducts.map(p => {
                  const isActive = `#${activeProduct}` === p.href;
                  const id = p.href.slice(1);
                  return (
                    <button
                      key={p.href}
                      type="button"
                      ref={el => { productTabRefs.current[id] = el; }}
                      style={
                        isMobile
                          ? { ...FILTER_NAV.prdTabMobile, ...(isActive ? FILTER_NAV.prdTabMobileOn : {}) }
                          : { ...PS.prdTab, ...(isActive ? PS.prdTabActive : PS.prdTabInact) }
                      }
                      onClick={() => handleProductClick(p.href)}
                    >
                      {p.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </nav>
      ) : (
        <nav style={PS.navOuter} aria-label="Products">
          <div className="ov-container">
            <div style={PS.catRow}>
              {CATEGORIES.map(cat => {
                const isActive = cat.id === activeCategory;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    style={{ ...PS.catTab, ...(isActive ? PS.catTabActive : PS.catTabInact) }}
                    onClick={() => {
                      const catEl = document.getElementById(cat.href.slice(1));
                      if (catEl) catEl.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                  >
                    <span style={PS.catLabel}>{cat.label}</span>
                    <span style={PS.catSub}>{cat.sub}</span>
                  </button>
                );
              })}
            </div>
            <div style={PS.prdRow}>
              {NAV_PRODUCTS.map(p => {
                const isActive = `#${activeProduct}` === p.href;
                return (
                  <button
                    key={p.href}
                    type="button"
                    style={{ ...PS.prdTab, ...(isActive ? PS.prdTabActive : PS.prdTabInact) }}
                    onClick={() => handleProductClick(p.href)}
                    onMouseEnter={e => { if (!isActive && !isMobile) e.currentTarget.style.background = "rgba(36,148,193,0.06)"; }}
                    onMouseLeave={e => { if (!isActive && !isMobile) e.currentTarget.style.background = "transparent"; }}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>
          </div>
        </nav>
      )}

      {/* ══ 1 — Fixed Annuities (white) ══════════════════════════════════ */}
      <section id="prd-cat-fixed-annuities" style={{ ...PS.sectionWhite, scrollMarginTop: scrollMargin }} className="ov-section prd-section">
        <div className="ov-container">
          <div style={PS.introRow} className="prd-intro-row prd-intro-img-right">
            <img src="assets/products-intro-grandparents.webp" alt="Grandmother holds baby's arm while Grandfather holds baby looking at them." loading="lazy" style={PS.introImg} className="prd-intro-img"/>
            <div style={PS.introText}>
              <div>
                <Eyebrow>Fixed Annuities</Eyebrow>
                <h2 style={PS.h2}>Predictable growth with <em style={{ fontStyle: "italic", color: "#2494C1" }}>guaranteed interest</em></h2>
              </div>
              <p style={PS.body}>Fixed annuities offer contractual interest-rate guarantees, providing opportunities for predictable, tax-deferred growth without direct stock-market exposure.</p>
              <FeatureList features={CAT1_FEATURES} />
            </div>
          </div>
          <div style={{ ...PS.cardsGrid, marginTop: 56 }} className="prd-cards-grid prd-cards-2col">
            <div id="prd-harbourview-myga" style={{ scrollMarginTop: scrollMargin }}><ProductCard {...PRODUCTS.harbourviewMYGA} tint /></div>
            <div id="prd-current-rate"     style={{ scrollMarginTop: scrollMargin }}><ProductCard {...PRODUCTS.currentRate} tint /></div>
            <div id="prd-sky-harbourview-myga" className="prd-card-full" style={{ scrollMarginTop: scrollMargin }}><ProductCard {...PRODUCTS.skyHarbourviewMYGA} tint /></div>
          </div>
        </div>
      </section>

      {/* ══ 2 — Fixed Indexed Annuities (dark navy) ═════════════════════ */}
      <section id="prd-cat-fixed-indexed" style={{ ...PS.sectionDark, scrollMarginTop: scrollMargin }} className="ov-section prd-section">
        <div className="ov-container">
          <div style={PS.introRow} className="prd-intro-row prd-intro-img-left">
            <img src="assets/products-intro-couple-wildlife.jpg" alt="Couple looking out at wildlife" loading="lazy" style={PS.introImg} className="prd-intro-img"/>
            <div style={PS.introText}>
              <div>
                <Eyebrow light compact style={{ lineHeight: "16px" }}>Fixed Indexed Annuities</Eyebrow>
                <h2 style={{ ...PS.h2, ...PS.h2Dark }}>Index-linked growth potential. <em style={{ fontStyle: "italic", color: "#70BABF" }}>Built-in downside protection.</em></h2>
              </div>
              <p style={PS.bodyDark}>The opportunity to earn index-linked interest while protecting against losses caused by negative index performance, subject to contract terms.</p>
              <FeatureList features={CAT2_FEATURES} dark />
            </div>
          </div>
          <div style={{ ...PS.cardsGrid, marginTop: 56 }} className="prd-cards-grid prd-cards-2col">
            <div id="prd-harbourview-fia" style={{ scrollMarginTop: scrollMargin }}><ProductCard {...PRODUCTS.harbourviewFIA} dark /></div>
            <div id="prd-caplock"         style={{ scrollMarginTop: scrollMargin }}><ProductCard {...PRODUCTS.capLock} dark /></div>
          </div>
        </div>
      </section>

      {/* ══ CTA ══════════════════════════════════════════════════════════ */}
      <section className="ov-section" style={{ background: "#fff" }}>
        <div className="ov-container">
          <CTABanner
            title="Find the right annuity"
            titleAccent="for your clients."
            headingStyle={{ letterSpacing: "-0.504px" }}
            accentStyle={{ letterSpacing: "-0.504px" }}
            body="Our team can help you match the right product to your client's retirement timeline, risk profile, and income goals."
            cta="Contact Sales"
            onClick={() => { window.location.hash = 'contact'; }}
          />
        </div>
      </section>
    </main>
  );
}
