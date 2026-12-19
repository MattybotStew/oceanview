// Page.jsx — Top-level shell: hash router + global header/CTA/footer
import { useState, useEffect, lazy, Suspense } from 'react'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import BackToTop from './BackToTop.jsx'
import HomeV2Page from './HomeV2Page.jsx'
import { LOCAL_PAGE_TITLES, LOCAL_PAGE_LOADERS } from '../data/localPages/index.js'

// Route-level code splitting: HomeV2Page + chrome stay eager; all other routes load on demand.
const HomePage = lazy(() => import('./HomePage.jsx'))
const FAQPage = lazy(() => import('./FAQPage.jsx'))
const StubPage = lazy(() => import('./StubPage.jsx'))
const LeadershipPage = lazy(() => import('./LeadershipPage.jsx'))
const ProductsPage = lazy(() => import('./ProductsPage.jsx'))
const CompanyPage = lazy(() => import('./CompanyPage.jsx'))
const ClientResourcesPage = lazy(() => import('./ClientResourcesPage.jsx'))
const InsightsPage = lazy(() => import('./InsightsPage.jsx'))
const ProfessionalsPage = lazy(() => import('./ProfessionalsPage.jsx'))
const SalesToolsPage = lazy(() => import('./SalesToolsPage.jsx'))
const AgentFAQsPage = lazy(() => import('./AgentFAQsPage.jsx'))
const ContactPage = lazy(() => import('./ContactPage.jsx'))
const LPLLandingPage = lazy(() => import('./LPLLandingPage.jsx'))
const CeteraLandingPage = lazy(() => import('./CeteraLandingPage.jsx'))
const NationalSeniorGamesPage = lazy(() => import('./NationalSeniorGamesPage.jsx'))
const ProtectionForWhatsNextPage = lazy(() => import('./ProtectionForWhatsNextPage.jsx'))
const BlogPage = lazy(() => import('./BlogPage.jsx'))
const BlogArticlePage = lazy(() => import('./BlogArticlePage.jsx'))
const PressReleasePickleballPage = lazy(() => import('./PressReleasePickleballPage.jsx'))
const PickleballPage = lazy(() => import('./PickleballPage.jsx'))
const BlogProtectionAgentArticlePage = lazy(() => import('./BlogProtectionAgentArticlePage.jsx'))
const BlogProtectionClientArticlePage = lazy(() => import('./BlogProtectionClientArticlePage.jsx'))
const HarbourviewFIAPage = lazy(() => import('./HarbourviewFIAPage.jsx'))
const HarbourviewMYGAPage = lazy(() => import('./HarbourviewMYGAPage.jsx'))
const SkyHarbourviewMYGAPage = lazy(() => import('./SkyHarbourviewMYGAPage.jsx'))
const HorizonMYGAPage = lazy(() => import('./HorizonMYGAPage.jsx'))
const CurrentRateFIAPage = lazy(() => import('./CurrentRateFIAPage.jsx'))
const CapLockFIAPage = lazy(() => import('./CapLockFIAPage.jsx'))
const LevelCapFIAPage = lazy(() => import('./LevelCapFIAPage.jsx'))
const TopsiderFIAPage = lazy(() => import('./TopsiderFIAPage.jsx'))
const BoardPage = lazy(() => import('./BoardPage.jsx'))
const NewsroomPage = lazy(() => import('./NewsroomPage.jsx'))
const WhitePapersPage = lazy(() => import('./WhitePapersPage.jsx'))
const CaseStudiesPage = lazy(() => import('./CaseStudiesPage.jsx'))
const RetirementRiskPage = lazy(() => import('./RetirementRiskPage.jsx'))
const LifeEventsPage = lazy(() => import('./LifeEventsPage.jsx'))
const DownloadsPage = lazy(() => import('./DownloadsPage.jsx'))
const OurStoryPage = lazy(() => import('./OurStoryPage.jsx'))
const IndividualsPage = lazy(() => import('./IndividualsPage.jsx'))
const StateApprovalPage = lazy(() => import('./StateApprovalPage.jsx'))
const DisclaimersPage = lazy(() => import('./DisclaimersPage.jsx'))
const PrivacyPage = lazy(() => import('./PrivacyPage.jsx'))
const TermsPage = lazy(() => import('./TermsPage.jsx'))
const AccessibilityPage = lazy(() => import('./AccessibilityPage.jsx'))
const AgentPortalPage = lazy(() => import('./AgentPortalPage.jsx'))
const DesignPage = lazy(() => import('./DesignPage.jsx'))
const NavDropdownsPage = lazy(() => import('./NavDropdownsPage.jsx'))
const ProductTabExamplesPage = lazy(() => import('./ProductTabExamplesPage.jsx'))
const RRSMarketRiskPage = lazy(() => import('./RRSMarketRiskPage.jsx'))
const RRSInflationRiskPage = lazy(() => import('./RRSInflationRiskPage.jsx'))
const RRSLongevityRiskPage = lazy(() => import('./RRSLongevityRiskPage.jsx'))
const RRSInterestRateRiskPage = lazy(() => import('./RRSInterestRateRiskPage.jsx'))
const LESApproachingRetirementPage = lazy(() => import('./LESApproachingRetirementPage.jsx'))
const LESMarketVolatilityPage = lazy(() => import('./LESMarketVolatilityPage.jsx'))
const LESFinancialWindfallPage = lazy(() => import('./LESFinancialWindfallPage.jsx'))
const LESCareerTransitionsPage = lazy(() => import('./LESCareerTransitionsPage.jsx'))
const FIAOverviewPage = lazy(() => import('./FIAOverviewPage.jsx'))
const SP500StrategyPage = lazy(() => import('./SP500StrategyPage.jsx'))
const RussellStrategyPage = lazy(() => import('./RussellStrategyPage.jsx'))
const NasdaqStrategyPage = lazy(() => import('./NasdaqStrategyPage.jsx'))
const BrochuresPage = lazy(() => import('./BrochuresPage.jsx'))
const AlzheimersAwarenessPage = lazy(() => import('./AlzheimersAwarenessPage.jsx'))
const RenewalRatesPage = lazy(() => import('./RenewalRatesPage.jsx'))
const HowMygasComparePage = lazy(() => import('./HowMygasComparePage.jsx'))
const ComplianceCornerPage = lazy(() => import('./ComplianceCornerPage.jsx'))
const RatesPage = lazy(() => import('./RatesPage.jsx'))
const MsciWorldPage = lazy(() => import('./MsciWorldPage.jsx'))

const MygaComparisonPage = lazy(() =>
  Promise.all([import('./ComparisonPage.jsx'), import('../data/comparisons.js')])
    .then(([{ default: C }, { mygaComparison }]) => ({ default: () => <C page={mygaComparison} /> }))
)
const FiaComparisonPage = lazy(() =>
  Promise.all([import('./ComparisonPage.jsx'), import('../data/comparisons.js')])
    .then(([{ default: C }, { fiaComparison }]) => ({ default: () => <C page={fiaComparison} /> }))
)

// Cached lazy wrapper per ported local-WP route so LocalPage + JSON load on demand
const LOCAL_LAZY_COMPONENTS = {}
function getLocalPageComponent(route) {
  if (!LOCAL_LAZY_COMPONENTS[route]) {
    LOCAL_LAZY_COMPONENTS[route] = lazy(() =>
      Promise.all([import('./LocalPage.jsx'), LOCAL_PAGE_LOADERS[route]()])
        .then(([{ default: LocalPage }, { default: data }]) => ({
          default: () => <LocalPage data={data} />,
        }))
    )
  }
  return LOCAL_LAZY_COMPONENTS[route]
}

const STUB_ROUTES = {
  // Top-level nav
  // About sub-pages
  // "board" and "newsroom" handled as real pages below
  // Insights sub-pages — retirement-risk and life-events are real pages
  // Professionals sub-pages
  // agent-faqs and sales-tools are real pages — handled in switch below
};

const ROUTE_TO_NAV = {
  "about": "About", "products": "Products",
  "client-resources": "Client Resources", "insights": "Insights",
  "faq": "FAQ", "blog": "Blog", "professional-blog": "Blog", "blog-annuity-timing": "Blog", "blog-retirement-protection-agent": "Blog", "blog-retirement-protection-client": "Blog", "leadership": "About", "board": "About", "newsroom": "About",
  "white-papers": "Insights", "case-studies": "Client Resources",
  "retirement-risk": "Insights", "life-events": "Insights",
  "rrs-market-risk": "Insights", "rrs-inflation-risk": "Insights",
  "rrs-longevity-risk": "Insights", "rrs-interest-rate-risk": "Insights",
  "les-approaching-retirement": "Insights", "les-market-volatility": "Insights",
  "les-financial-windfall": "Insights", "les-career-transitions": "Insights",
  "sp500-strategy": "Products", "russell-strategy": "Products", "nasdaq-strategy": "Products",
  "downloads": "Client Resources", "brochures": "Client Resources", "our-story": "About", "individuals": "",
  "state-approval": "Professionals",
  "disclaimers": "", "privacy": "", "terms": "", "accessibility": "", "design": "", "nav-dropdowns": "", "product-tab-examples": "", "products-filter-test": "",
  "professionals": "Professionals", "sales-tools": "Professionals",
  "agent-faqs": "Professionals", "lpl-landing": "Professionals", "cetera-landing": "Professionals",
  "national-senior-games": "",
  "protection-for-whats-next": "",
  "alzheimers-awareness": "",
  "renewal-rates": "",
  "home-v2": "",
  "home-legacy": "",
};

const HOME_V2_ROUTES = new Set(["home", "home-v2"]);

const PAGE_ROUTES = new Set([
  "", "home", "products", "about", "client-resources", "insights", "faq",
  "blog", "professional-blog", "blog-annuity-timing", "blog-retirement-protection-agent", "blog-retirement-protection-client", "leadership", "board", "newsroom", "white-papers", "case-studies",
  "retirement-risk", "life-events", "downloads", "brochures", "our-story", "individuals", "state-approval",
  "rrs-market-risk", "rrs-inflation-risk", "rrs-longevity-risk", "rrs-interest-rate-risk",
  "les-approaching-retirement", "les-market-volatility", "les-financial-windfall", "les-career-transitions",
  "professionals", "sales-tools", "agent-faqs",
  "contact", "lpl-landing", "cetera-landing", "national-senior-games",
  "protection-for-whats-next",
  "alzheimers-awareness",
  "renewal-rates",
  "home-v2", "home-legacy",
  "harbourview-currentrate-myga-comparison", "caplock-harbourview-fia-comparison",
  "how-oceanview-mygas-compare",
  "compliance-corner",
  "pickleball",
  "press-release-pickleball-2026",
  "rates",
  "disclaimers", "privacy", "terms", "accessibility", "agent-portal", "design", "nav-dropdowns", "product-tab-examples", "products-filter-test",
  // product pages — canonical routes
  "harbourview-myga", "horizon-myga", "sky-harbourview-myga",
  "current-rate-fia", "harbourview-fia",
  "caplock", "levelcap", "topsider", "fia-overview",
  "sp500-strategy", "russell-strategy", "nasdaq-strategy",
  // legacy aliases kept for any existing links
  "harbourview", "sky-harbourview", "fia-harbourview",
  ...Object.keys(STUB_ROUTES),
  ...Object.keys(LOCAL_PAGE_LOADERS),
]);

export default function Page() {
  const getRoute = () => ((window.location.hash.replace("#", "").split("?")[0]) || "home").toLowerCase();

  const [route, setRoute] = useState(getRoute);
  const [hashVersion, setHashVersion]   = useState(0);  // bumped on every hash change to force re-render when only query param changes

  useEffect(() => {
    const onHash = () => {
      const newRoute = getRoute();
      if (!PAGE_ROUTES.has(newRoute)) return; // in-page anchor — let browser scroll natively
      setRoute(newRoute);
      setHashVersion(v => v + 1);  // ensures re-render even when route slug is unchanged (e.g. ?tab= param changes)
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // Dynamic page title + meta description
  useEffect(() => {
    const titles = {
      "": "Oceanview Life and Annuity",
      "home": "Oceanview Life and Annuity",
      "products": "Products — Oceanview",
      "about": "About — Oceanview",
      "client-resources": "Client Resources — Oceanview",
      "insights": "Insights — Oceanview",
      "faq": "FAQ — Oceanview",
      "blog": "Blog — Oceanview",
      "professional-blog": "Financial Professional Blog — Oceanview",
      "blog-annuity-timing": "When Is the Best Time to Consider Buying an Annuity? — Oceanview",
      "blog-retirement-protection-agent": "Retirement Protection Starts with Better Questions — Oceanview",
      "blog-retirement-protection-client": "Five Questions to Ask About Protecting Your Retirement Plan — Oceanview",
      "leadership": "Leadership — Oceanview",
      "board": "Board of Directors — Oceanview",
      "newsroom": "Newsroom — Oceanview",
      "white-papers": "White Papers — Oceanview",
      "case-studies": "Case Studies — Oceanview",
      "retirement-risk": "Retirement Risk — Oceanview",
      "life-events": "Life Events — Oceanview",
      "rrs-market-risk": "Market Risk — Retirement Risk Series — Oceanview",
      "rrs-inflation-risk": "Inflation Risk — Retirement Risk Series — Oceanview",
      "rrs-longevity-risk": "Longevity Risk — Retirement Risk Series — Oceanview",
      "rrs-interest-rate-risk": "Interest Rate Risk — Retirement Risk Series — Oceanview",
      "les-approaching-retirement": "Approaching Retirement — Life Events Series — Oceanview",
      "les-market-volatility": "Market Volatility — Life Events Series — Oceanview",
      "les-financial-windfall": "Financial Windfall — Life Events Series — Oceanview",
      "les-career-transitions": "Career Transitions — Life Events Series — Oceanview",
      "downloads": "Downloads — Oceanview",
      "brochures": "Brochures, Applications & Forms — Oceanview",
      "our-story": "Our Story — Oceanview",
      "individuals": "Individuals — Oceanview",
      "professionals": "Professionals — Oceanview",
      "contact": "Contact — Oceanview",
      "disclaimers": "Disclaimers — Oceanview",
      "privacy": "Privacy Notice — Oceanview",
      "terms": "Terms of Use — Oceanview",
      "accessibility": "Accessibility — Oceanview",
      "agent-portal":  "Agent Portal — Oceanview",
      "levelcap": "LevelCap FIA — Oceanview",
      "fia-overview": "Fixed Indexed Annuities — Oceanview",
      "sp500-strategy": "S&P 500 Crediting Strategy — Harbourview FIA — Oceanview",
      "russell-strategy": "Russell 2000 Crediting Strategy — Harbourview FIA — Oceanview",
      "nasdaq-strategy": "Nasdaq-100 Crediting Strategy — Harbourview FIA — Oceanview",
      "national-senior-games": "Oceanview Life | Proud Sponsor of the National Senior Games Association",
      "cetera-landing": "Cetera — Current Rates and Resources — Oceanview",
      "lpl-landing": "LPL — Current Rates and Resources — Oceanview",
      "protection-for-whats-next": "Protection for What's Next | Oceanview Life",
      "alzheimers-awareness": "Financial Planning for Alzheimer's & Dementia | Oceanview",
      "renewal-rates": "Harbourview FIA Renewal Rates | Oceanview Life",
      "design": "Design System — Oceanview",
      "nav-dropdowns": "Nav Dropdowns Showcase — Oceanview",
      "product-tab-examples": "Product Tabs — Oceanview",
      "products-filter-test": "Products (Filter Nav Test) — Oceanview",
      "home-v2": "Oceanview Life and Annuity",
      "home-legacy": "Previous Homepage — Oceanview",
      "harbourview-currentrate-myga-comparison": "Harbourview MYGA or CurrentRate MYGA? — Oceanview",
      "caplock-harbourview-fia-comparison": "CapLock FIA or Harbourview FIA? — Oceanview",
      "how-oceanview-mygas-compare": "How Oceanview MYGAs Compare — Oceanview",
      "compliance-corner": "Compliance Corner — Oceanview",
      "pickleball": "USA Pickleball Sponsorship — Oceanview",
      "press-release-pickleball-2026": "Oceanview Named Title Sponsor of the 2026 Oceanview USA Pickleball National Championships — Oceanview",
      "rates": "Current Annuity Rates — Oceanview",
    };
    const descriptions = {
      "": "Clear annuity solutions for the retirement ahead. Oceanview offers fixed and fixed indexed annuities built around straightforward features, competitive value and long-term retirement solutions.",
      "home": "Clear annuity solutions for the retirement ahead. Oceanview offers fixed and fixed indexed annuities built around straightforward features, competitive value and long-term retirement solutions.",
      "products": "Explore Oceanview's full lineup of fixed and fixed-indexed annuities — guaranteed growth, principal protection, and flexible income options.",
      "about": "Learn about Oceanview Life and Annuity Company — our mission, history since 1987, A.M. Best A rating, and commitment to retirement security.",
      "client-resources": "Resources for Oceanview policyholders — case studies, downloads, rates, comparisons, glossary, and more.",
      "insights": "Retirement planning insights, research, and educational content from Oceanview Life and Annuity.",
      "faq": "Frequently asked questions about Oceanview annuities, products, account management, and company information.",
      "blog": "Articles and perspectives on retirement planning, annuities, and financial security from Oceanview.",
      "professional-blog": "A financial professional blog from Oceanview — retirement planning perspectives, product updates and practical resources for advisors.",
      "blog-annuity-timing": "A practical look at when it makes sense to consider buying an annuity, from approaching retirement to reassessing income needs.",
      "blog-retirement-protection-agent": "Use Oceanview's Retirement Protection Conversation Guide and Checkup to ask better questions, uncover priorities and earn permission for a deeper planning discussion.",
      "blog-retirement-protection-client": "Five educational questions to help you reflect on predictable income, market uncertainty, interest rates, longevity and the role of your savings in retirement.",
      "leadership": "Meet Oceanview's executive leadership team — decades of experience in insurance and financial services.",
      "board": "Oceanview's board of directors brings deep expertise in finance, risk management, and regulatory compliance.",
      "newsroom": "Press releases, media coverage, and company announcements from Oceanview Life and Annuity.",
      "professionals": "Tools, resources, and support for financial professionals and insurance agents working with Oceanview.",
      "contact": "Get in touch with Oceanview Life and Annuity — customer service, agent support, and general inquiries.",
      "individuals": "Retirement solutions for individuals — explore how Oceanview annuities can protect and grow your savings.",
      "accessibility": "Oceanview Life and Annuity is committed to making OceanviewLife.com accessible to everyone, in line with WCAG 2.0 AA standards.",
      "agent-portal": "Secure login for licensed Oceanview agents — manage client accounts, submit new business, and access sales tools.",
      "levelcap": "LevelCap Fixed Indexed Annuity keeps the declared cap level for the full 5- or 7-year surrender-charge period on selected Cap Rate Guarantee Strategies.",
      "fia-overview": "Explore Oceanview's Fixed Indexed Annuity line — Harbourview FIA, CapLock, LevelCap, and Topsider — index-linked growth with zero-floor principal protection.",
      "national-senior-games": "Oceanview Life and Annuity Company is proud to sponsor the National Senior Games Association and celebrate active aging, community, competition and the long game in life and retirement.",
      "cetera-landing": "Current Cetera-approved rates, product materials and sales support for Harbourview MYGA, Harbourview FIA and CapLock FIA — for Cetera financial professionals only.",
      "lpl-landing": "Current LPL-approved rates, product materials and Simplicity support for Harbourview FIA and Horizon MYGA — for LPL financial professionals only.",
      "protection-for-whats-next": "Use Oceanview's Retirement Protection Conversation Guide and client Checkup to ask better questions, uncover retirement priorities and identify where a deeper conversation may help.",
      "alzheimers-awareness": "Learn practical steps to plan for Alzheimer's and dementia, from legal documents and care costs to financial safeguards, retirement resources and next steps.",
      "renewal-rates": "Explore Oceanview’s historical Harbourview FIA renewal cap-rate experience, how renewal rates are reviewed, and what financial professionals should consider beyond the initial rate.",
      "design": "Oceanview Design System and WPBakery how-to — tokens, components, and docs/wpbakery classes for the WordPress build-out.",
      "nav-dropdowns": "All desktop header mega-menus open and stacked for design review — About, Products, Client Resources, Insights.",
      "product-tab-examples": "Five product-first sticky tab ideas for the Products page — full titles, identical catalog under each option.",
      "products-filter-test": "Test Products page with option 5 nav — parent category filter chips + product tabs. Same catalog as #products.",
      "home-v2": "Clear annuity solutions for the retirement ahead. Oceanview offers fixed and fixed indexed annuities built around straightforward features, competitive value and long-term retirement solutions.",
      "home-legacy": "Previous Oceanview homepage (carousel hero, prod-parity layout). Retained for reference at #home-legacy.",
      "harbourview-currentrate-myga-comparison": "Compare Harbourview MYGA and CurrentRate MYGA — rate certainty versus annual rate responsiveness.",
      "caplock-harbourview-fia-comparison": "Compare CapLock FIA and Harbourview FIA — cap predictability versus broader interest-crediting choice.",
      "how-oceanview-mygas-compare": "How Oceanview MYGAs compare with other A-rated carriers across 2-, 3- and 4-year terms — rates, terms and what to consider.",
      "compliance-corner": "Compliance Corner is Oceanview's compliance e-newsletter — download every issue from the archive.",
      "pickleball": "Oceanview Life and Annuity Company is a proud sponsor of USA Pickleball — fixed annuity solutions for clarity, stability, and confidence.",
      "press-release-pickleball-2026": "Oceanview Life and Annuity Company is the Title Sponsor of the 2026 Oceanview USA Pickleball National Championships, October 31–November 8, 2026 in San Diego.",
      "rates": "Current MYGA and FIA rates for every Oceanview product — guaranteed rates, caps and participation rates in one place.",
    };
    document.title = titles[route] || (LOCAL_PAGE_TITLES[route] ? `${LOCAL_PAGE_TITLES[route]} — Oceanview` : "Oceanview Life and Annuity");
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }
    meta.content = descriptions[route] || "Oceanview Life and Annuity Company — fixed and fixed-indexed annuities for retirement security. A-rated by A.M. Best.";
  }, [route]);

  const goto = (r) => {
    const slug = (r === "Home" || r === "home") ? "" : r.toLowerCase().replace(/\s+/g, "-");
    window.location.hash = slug;
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const renderPage = () => {
    if (route === 'msci-world-fixed-indexed-annuity') return <MsciWorldPage />;
    if (LOCAL_PAGE_LOADERS[route]) {
      const LazyLocal = getLocalPageComponent(route);
      return <LazyLocal />;
    }
    if (STUB_ROUTES[route]) {
      const { title, eyebrow } = STUB_ROUTES[route];
      return <StubPage title={title} eyebrow={eyebrow} />;
    }
    switch (route) {
      case "products":          return <ProductsPage navVariant="parent-filter" />;
      case "products-filter-test": return <ProductsPage navVariant="parent-filter" />;
      // product detail pages
      case "harbourview-myga":      return <HarbourviewMYGAPage />;
      case "harbourview":           return <HarbourviewMYGAPage />;       // legacy alias
      case "horizon-myga":          return <HorizonMYGAPage />;
      case "sky-harbourview-myga":  return <SkyHarbourviewMYGAPage />;
      case "sky-harbourview":       return <SkyHarbourviewMYGAPage />;   // legacy alias
      case "current-rate-fia":      return <CurrentRateFIAPage />;
      case "harbourview-fia":       return <HarbourviewFIAPage />;
      case "fia-harbourview":       return <HarbourviewFIAPage />;       // legacy alias
      case "caplock":               return <CapLockFIAPage />;
      case "levelcap":              return <LevelCapFIAPage />;
      case "topsider":              return <TopsiderFIAPage />;
      case "fia-overview":          return <FIAOverviewPage />;
      case "sp500-strategy":        return <SP500StrategyPage />;
      case "russell-strategy":      return <RussellStrategyPage />;
      case "nasdaq-strategy":       return <NasdaqStrategyPage />;
      case "board":              return <BoardPage />;
      case "newsroom":           return <NewsroomPage />;
      case "white-papers":       return <WhitePapersPage />;
      case "case-studies":       return <CaseStudiesPage />;
      case "retirement-risk":    return <RetirementRiskPage />;
      case "life-events":        return <LifeEventsPage />;
      case "rrs-market-risk":            return <RRSMarketRiskPage />;
      case "rrs-inflation-risk":         return <RRSInflationRiskPage />;
      case "rrs-longevity-risk":         return <RRSLongevityRiskPage />;
      case "rrs-interest-rate-risk":     return <RRSInterestRateRiskPage />;
      case "les-approaching-retirement": return <LESApproachingRetirementPage />;
      case "les-market-volatility":      return <LESMarketVolatilityPage />;
      case "les-financial-windfall":     return <LESFinancialWindfallPage />;
      case "les-career-transitions":     return <LESCareerTransitionsPage />;
      case "downloads":          return <DownloadsPage />;
      case "brochures":          return <BrochuresPage />;
      case "our-story":          return <OurStoryPage />;
      case "individuals":        return <IndividualsPage />;
      case "state-approval":     return <StateApprovalPage />;
      case "disclaimers":        return <DisclaimersPage />;
      case "privacy":            return <PrivacyPage />;
      case "terms":              return <TermsPage />;
      case "accessibility":      return <AccessibilityPage />;
      case "agent-portal":       return <AgentPortalPage />;
      case "design":             return <DesignPage />;
      case "nav-dropdowns":      return <NavDropdownsPage />;
      case "product-tab-examples": return <ProductTabExamplesPage />;
      case "about":             return <CompanyPage />;
      case "client-resources":  {
        const tabParam = window.location.hash.includes('?tab=') ? window.location.hash.split('?tab=')[1]?.split('&')[0] : null;
        return <ClientResourcesPage tab={tabParam} />;
      }
      case "insights":          return <InsightsPage />;
      case "professionals":     return <ProfessionalsPage />;
      case "pickleball":         return <PickleballPage />;
      case "press-release-pickleball-2026": return <PressReleasePickleballPage />;
      case "sales-tools":       return <SalesToolsPage />;
      case "agent-faqs":        return <AgentFAQsPage />;
      case "contact":           return <ContactPage />;
      case "blog":               return <BlogPage />;
      case "professional-blog":  return <BlogPage heading="Financial Professional Blog" variant="professional" />;
      case "blog-annuity-timing": return <BlogArticlePage />;
      case "blog-retirement-protection-agent": return <BlogProtectionAgentArticlePage />;
      case "blog-retirement-protection-client": return <BlogProtectionClientArticlePage />;
      case "lpl-landing":        return <LPLLandingPage />;
      case "cetera-landing":     return <CeteraLandingPage />;
      case "national-senior-games": return <NationalSeniorGamesPage />;
      case "protection-for-whats-next": return <ProtectionForWhatsNextPage />;
      case "alzheimers-awareness": return <AlzheimersAwarenessPage />;
      case "renewal-rates": return <RenewalRatesPage />;
      case "home":
      case "home-v2":            return <HomeV2Page goto={goto} />;
      case "home-legacy":        return <HomePage goto={goto} />;
      case "harbourview-currentrate-myga-comparison": return <MygaComparisonPage />;
      case "caplock-harbourview-fia-comparison":      return <FiaComparisonPage />;
      case "how-oceanview-mygas-compare":             return <HowMygasComparePage />;
      case "compliance-corner":                        return <ComplianceCornerPage />;
      case "rates":                                    return <RatesPage />;
      case "faq":               return <FAQPage />;
      case "leadership":        return <LeadershipPage />;
      default:                  return <HomePage goto={goto} />;
    }
  };

  return (
    <>
      <div style={{ position: "sticky", top: 0, zIndex: 100 }}>
        <Header active={ROUTE_TO_NAV[route] || ""} onNav={goto} />
      </div>
      <div id="main-content" tabIndex={-1} style={{ outline: "none" }}>
        <Suspense fallback={<div style={{ minHeight: "60vh" }} />}>
          {renderPage()}
        </Suspense>
      </div>
      <Footer hideSignup={route === "national-senior-games" || route === "alzheimers-awareness" || route === "cetera-landing" || route === "lpl-landing" || HOME_V2_ROUTES.has(route)} />
      <BackToTop />
    </>
  );
}
