import PageHero from './PageHero.jsx'
import CTABanner from './CTABanner.jsx'
import { PillGhost, TextLink } from './Buttons.jsx'
import { Eyebrow } from './common.jsx'

const S = {
  h2: {
    fontFamily: "var(--ov-ff-display)", fontWeight: 400,
    fontSize: "clamp(32px, 3.2vw, 42px)", lineHeight: 1.2,
    letterSpacing: "-0.027em", color: "#233d7c", margin: 0,
  },
  accent: { fontStyle: "italic", color: "#70babf" },
  body: {
    fontFamily: "var(--ov-ff-sans)", fontSize: 14, lineHeight: 1.65,
    color: "#6b7280", margin: 0,
  },
  bodyLg: {
    fontFamily: "var(--ov-ff-sans)", fontSize: 17, lineHeight: 1.6,
    color: "#4a5568", margin: 0,
  },
  checkCard: {
    background: "rgba(112,186,191,0.2)",
    borderRadius: 12,
    padding: "19px 24px 20px",
    display: "flex", flexDirection: "column", gap: 12,
  },
  checkCardLabel: {
    fontFamily: "var(--ov-ff-sans)", fontWeight: 600, fontSize: 10,
    letterSpacing: "1.2px", textTransform: "uppercase", color: "#2494c1",
  },
};

function CheckItem({ last, children }) {
  return (
    <div style={{
      display: "flex", alignItems: "flex-start", gap: 8,
      borderBottom: last ? "none" : "1px solid rgba(36,148,193,0.1)",
      padding: last ? "10px 0 0" : "10px 0 11px",
    }}>
      <svg width="8" height="9" viewBox="0 0 8 9" fill="none" style={{ flexShrink: 0, marginTop: 7 }}>
        <path d="M1 4.5L3.2 6.5L7 2.5" stroke="#2494c1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <p style={{ fontFamily: "var(--ov-ff-sans)", fontSize: 14, lineHeight: 1.65, color: "#6b7280", margin: 0 }}>
        {children}
      </p>
    </div>
  );
}

function CheckItemBold({ last, label, body }) {
  return (
    <div style={{
      display: "flex", alignItems: "flex-start", gap: 8,
      borderBottom: last ? "none" : "1px solid rgba(36,148,193,0.1)",
      padding: last ? "10px 0 0" : "10px 0 11px",
    }}>
      <svg width="8" height="9" viewBox="0 0 8 9" fill="none" style={{ flexShrink: 0, marginTop: 7 }}>
        <path d="M1 4.5L3.2 6.5L7 2.5" stroke="#2494c1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <p style={{ fontFamily: "var(--ov-ff-sans)", fontSize: 14, lineHeight: 1.65, color: "#6b7280", margin: 0 }}>
        <strong style={{ fontWeight: 600, color: "#4a5568" }}>{label} </strong>
        {body}
      </p>
    </div>
  );
}

export default function CompanyPage() {
  return (
    <main>

      {/* Hero */}
      <div className="about-hero-match">
        <PageHero
          image="assets/local/about/hero-golf-men.webp"
          eyebrow="Since 1987"
          title="Retirement solutions designed for"
          titleAccent="clarity and confidence."
          subtitle="Guaranteed interest, flexible options, and growth potential — with principal protection at every step."
          titleStyle={{ maxWidth: 640 }}
          ctaPrimary="Learn More"
          onPrimary={() => { document.getElementById("why-oceanview")?.scrollIntoView({ behavior: "smooth" }); }}
        />
      </div>

      {/* Why Oceanview — card left, photo right */}
      <section id="why-oceanview" style={{ background: "#fff", padding: "80px 0" }}>
        <div className="ov-container">
          <div style={{ display: "flex", gap: 80, alignItems: "flex-start" }} className="ov-about-diff-grid">
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={S.checkCard}>
                <span style={S.checkCardLabel}>Why Oceanview</span>
                <CheckItemBold
                  label="Financial Strength You Can Trust:"
                  body="Our “A” (Excellent) rating from A.M. Best reflects an independent assessment of our financial strength and ability to meet ongoing insurance obligations."
                />
                <CheckItemBold
                  label="Simplicity and Transparency:"
                  body="We design our annuity products without unnecessary complexities or hidden clauses. This clarity is intended to help you better understand your annuity options and make infomed financial decisions."
                />
                <CheckItemBold
                  label="Competitive Rates for Growth Potential:"
                  body="Our annuities offer competitive rates designed to support the growth potential of your retirement savings."
                />
                <CheckItemBold
                  label="Personalized Solutions Tailored to You:"
                  body="We recognize that everyone's retirement journey is unique. By collaborating with financial professionals, we tailor our solutions to meet your specific needs."
                />
                <CheckItemBold
                  last
                  label="Commitment to Your Peace of Mind:"
                  body="Your financial well-being is our top priority. We strive to provide a seamless and reassuring experience as you plan for a secure future."
                />
              </div>
            </div>
            <div style={{ width: 480, height: 480, borderRadius: 16, overflow: "hidden", flexShrink: 0 }} className="ov-about-diff-photo">
              <img
                src="assets/local/about/two-men-lunch.webp"
                loading="lazy"
                alt=""
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* We believe in / Advisors receive — two cards */}
      <section style={{ background: "#fff", paddingBottom: 80 }}>
        <div className="ov-container">
          <div style={{ display: "flex", gap: 24, alignItems: "stretch" }} className="ov-about-features-grid">
            <div style={{ ...S.checkCard, flex: 1, minWidth: 0 }}>
              <span style={S.checkCardLabel}>We believe in</span>
              <CheckItem>Products designed without hidden clauses or unnecessary complexity</CheckItem>
              <CheckItem>Competitive rates designed to support long-term retirement savings goals.</CheckItem>
              <CheckItem>A zero-percent floor on indexed strategies — protection against losses due to negative index performance, subject to contract terms.</CheckItem>
              <CheckItem last>Products distributed through a nationwide network of licensed financial professionals, subject to state availability.</CheckItem>
            </div>
            <div style={{ ...S.checkCard, flex: 1, minWidth: 0 }}>
              <span style={S.checkCardLabel}>Financial professionals who work with Oceanview receive</span>
              <CheckItem>A dedicated new business team from application to issuance</CheckItem>
              <CheckItem>In-force policy support throughout the client relationship</CheckItem>
              <CheckItem>Clear, straightforward product education and materials</CheckItem>
              <CheckItem last>A service team built around quick, reliable answers</CheckItem>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted partner — photo left, text right */}
      <section style={{ background: "#fff", padding: "80px 0" }}>
        <div className="ov-container">
          <div style={{ display: "flex", gap: 80, alignItems: "center" }} className="ov-about-story-grid">
            <div style={{ width: 420, height: 420, borderRadius: 24, overflow: "hidden", flexShrink: 0 }} className="ov-about-story-photo">
              <img
                src="assets/local/about/couple-tablet.webp"
                loading="lazy"
                alt=""
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </div>
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 43 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
                <Eyebrow style={{ marginBottom: 0 }}>Since 1987</Eyebrow>
                <h2 style={S.h2}>
                  A trusted partner for{" "}
                  <em style={S.accent}>retirement security</em>
                </h2>
              </div>
              <p style={S.bodyLg}>
                Oceanview Life and Annuity Company stands as a reliable source of top-tier fixed
                and fixed-indexed annuity offerings. Our paramount objective is to offer a sense
                of security and financial stability to both our agents, who recommend our annuities
                to their clients, and our policyholders as they strive to achieve their financial
                objectives through our annuity products.
              </p>
              <div>
                <PillGhost onClick={() => { window.location.hash = "leadership"; }}>
                  Meet Our Leadership
                </PillGhost>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Financial strength — text left, photo right */}
      <section style={{ background: "#fff", padding: "80px 0" }}>
        <div className="ov-container">
          <div style={{ display: "flex", gap: 80, alignItems: "center" }} className="ov-about-ambest-grid">
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 39 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
                <Eyebrow style={{ marginBottom: 0 }}>Financial Strength</Eyebrow>
                <h2 style={S.h2}>
                  Rated{" "}
                  <em style={{ ...S.accent, color: "#2494c1" }}>“A” Excellent</em>
                  {" "}by A.M. Best
                </h2>
              </div>
              <p style={S.bodyLg}>
                Oceanview Life and Annuity Company holds an A (Excellent) Financial Strength
                Rating from A.M. Best — recognition of our balance-sheet strength, operating
                performance, and prudent enterprise risk management. Oceanview annuity products
                are subject to state approval; product features, form numbers, options, and
                availability may vary by state.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <TextLink color="#1A3070" style={{ fontSize: 18, lineHeight: "29px", fontWeight: 600 }}>Learn More</TextLink>
                <TextLink color="#1976A0" style={{ fontSize: 18, lineHeight: "29px", fontWeight: 600 }}>Learn More About Renewal Rates</TextLink>
              </div>
            </div>
            <div style={{ width: 420, height: 420, borderRadius: 24, overflow: "hidden", flexShrink: 0 }} className="ov-about-ambest-photo">
              <img
                src="assets/local/about/adobestock-584791928.jpeg"
                loading="lazy"
                alt=""
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA banner */}
      <section style={{ background: "#fff", padding: "0 0 80px" }}>
        <div className="ov-container">
          <CTABanner
            title="Not sure which product is right for you?"
            headingStyle={{ fontWeight: 400 }}
            body="Talk to a financial professional or contact our team to find the solution that fits your retirement goals."
            cta="Get Started"
            onClick={() => { window.location.hash = "contact"; }}
          />
        </div>
      </section>

      {/* A.M. Best rating note */}
      <section style={{ background: "#fff", padding: "20px 16px 40px" }}>
        <p style={{
          fontFamily: "var(--ov-ff-sans)",
          fontSize: 13,
          lineHeight: 1.6,
          color: "var(--ov-grey-600)",
          margin: "0 auto",
          padding: "12px 24px",
          maxWidth: 800,
          textAlign: "center",
          background: "var(--ov-surface-tint)",
          borderRadius: 24,
        }}>
          A.M. Best Rating as of February, 11, 2026, is subject to change. A (Excellent) rating is
          third highest of fifteen possible rating classes for financial strength. The outlook
          assigned to these Credit Ratings is stable.
        </p>
      </section>

    </main>
  );
}
