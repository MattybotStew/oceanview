// PressReleasePickleballPage.jsx — Press release ported from local
// /press_releases_list/oceanview-named-title-sponsor-of-the-2026-oceanview-usa-pickleball-national-championships/
import ArticleTemplatePage from './ArticleTemplatePage.jsx'

const POST = {
  layout: 'post',
  backHash: 'newsroom',
  backLabel: 'Back to Newsroom',
  eyebrowRow: true,
  eyebrow: 'Press Releases',
  title: "Oceanview Named Title Sponsor of the 2026 Oceanview USA Pickleball National Championships",
  titleMaxWidth: 860,
  date: 'May 12, 2026',
  blocks: [
    { type: 'p', text: "Oceanview Life and Annuity Company is proud to be the Title Sponsor of the 2026 USA Pickleball National Championships." },
    { type: 'p', text: "Through this partnership, Oceanview is supporting one of the country’s fastest-growing sports and a championship event that brings together athletes, fans, and families from across the nation. Pickleball’s spirit of connection, confidence, and community aligns closely with Oceanview’s commitment to helping financial professionals support their clients with clarity and confidence." },
    { type: 'p', text: "We look forward to celebrating this exciting event with USA Pickleball and the broader pickleball community." },
    { type: 'p', variant: 'bold', text: "Announcement:" },
    { type: 'p', text: "USA Pickleball is proud to announce Oceanview Life and Annuity as the new title sponsor of its premier event, now officially named the 2026 Oceanview USA Pickleball National Championships. The partnership marks a significant milestone for the organization and reinforces the continued momentum of pickleball as one of the fastest-growing sports in the country." },
    { type: 'p', text: "Set to take place October 31–November 8, 2026, at Barnes Tennis Center in San Diego, California, the 2026 Oceanview USA Pickleball National Championships will bring together the nation’s top players competing at the highest level for national titles. As the longest-standing and only National Championships requiring qualification in the sport, the event represents the pinnacle of competitive pickleball in the United States." },
    { type: 'quote', text: "“This partnership marks an exciting new chapter for our National Championships and the continued rise of pickleball nationwide,” said Mike Nealy, Chief Executive Officer of USA Pickleball. “Oceanview’s dedication to helping individuals achieve their goals and have confidence in their future mirrors our commitment to growing a strong, vibrant pickleball community. Together, we’re elevating the experience for athletes, fans, and the broader community at the sport’s most prestigious event.”" },
    { type: 'p', text: "The 2026 Oceanview USA Pickleball National Championships will feature top amateur athletes who have earned their place through USA Pickleball’s Path to Nationals, including Golden Ticket tournaments and the Tiered Point System (TPS) and elite professional athletes. The event will also include junior and wheelchair divisions, showcasing the inclusive nature of the sport and USA Pickleball’s commitment to “Pickleball is for All.”" },
    { type: 'p', text: "Oceanview Life and Annuity is a leading provider of retirement savings and annuity solutions, focused on helping individuals plan for a secure financial future through straightforward, transparent products and personalized service. The company offers fixed and fixed-indexed annuities designed to support long-term retirement goals and is nationally recognized for its financial strength and commitment to policyholders." },
    { type: 'quote', text: "“Pickleball’s incredible growth reflects the energy, optimism, and community that make the sport so special,” said Bill Egan, President & CEO at Oceanview Life and Annuity Company. “We’re excited to partner with USA Pickleball and support an event that brings together athletes and fans from across the country. The 2026 Oceanview USA Pickleball National Championships will be an unforgettable celebration of the sport.”" },
    { type: 'p', text: "In addition to world-class competition, the Championships will deliver an enhanced fan experience, community engagement opportunities, and national media exposure, further solidifying San Diego’s reputation as a premier destination for sports tourism." },
    { type: 'p', text: "For more information about the 2026 Oceanview USA Pickleball National Championships, visit usapickleballnationals.com." },
    { type: 'h3', text: "About Oceanview Life and Annuity Company" },
    { type: 'p', text: "Oceanview Life and Annuity Company is focused on helping individuals build financial confidence for retirement through straightforward, transparent annuity solutions. The company offers fixed and fixed-indexed annuities designed to provide principal protection, tax-deferred growth potential, and dependable retirement income solutions. Backed by strong financial stewardship and a commitment to service, Oceanview partners with financial professionals nationwide to help clients navigate retirement with confidence." },
  ],
  sidebar: {
    text: 'Questions about this announcement? Our team can help.',
    label: 'Contact Us',
    onClick: () => { window.location.hash = 'contact' },
  },
  cta: {
    eyebrow: 'Learn More',
    title: 'Explore Oceanview annuities.',
    body: 'Fixed and fixed indexed annuities designed for long-term retirement goals.',
    label: 'View Products',
    onClick: () => { window.location.hash = 'products' },
  },
}

export default function PressReleasePickleballPage() {
  return <ArticleTemplatePage post={POST} />
}
