// BlogProtectionAgentArticlePage.jsx — Agent article for the Protection for What's Next campaign
// Route: #blog-retirement-protection-agent
// Renders through the shared ArticleTemplatePage (post layout).
import { assetUrl } from './common.jsx'
import ArticleTemplatePage from './ArticleTemplatePage.jsx'

const GUIDE_PDF = assetUrl('assets/downloads/retirement-protection-conversation-guide.pdf')
const CHECKUP_PDF = assetUrl('assets/downloads/retirement-protection-checkup.pdf')

const POST = {
  layout: 'post',
  backHash: 'blog',
  backLabel: 'Back to Blog',
  eyebrow: 'Financial Professionals',
  title: 'Retirement Protection Starts with Better Questions',
  titleMaxWidth: 680,
  date: 'September 1, 2026',
  blocks: [
    { type: 'p', text: 'Retirement planning conversations often begin with growth — returns, allocation and accumulation. Protection deserves a place in the conversation, too. When clients can articulate what they understand clearly, what they can rely on and what may deserve a closer look, advisors earn permission for a deeper planning discussion.' },
    { type: 'p', text: 'Oceanview’s Retirement Protection Conversation Guide and client Checkup are designed to work together: the Guide prepares you for the meeting; the Checkup gives clients a simple, educational starting point.' },
    { type: 'image', src: assetUrl('assets/older-couple-1.png'), alt: 'Advisor and client reviewing a retirement plan' },
    { type: 'h3', text: 'Ask. Listen. Clarify. Connect.' },
    { type: 'p', text: 'Use the Checkup question as written. Listen for uncertainty, assumptions and competing priorities. Ask one follow-up before discussing possible solutions. Then reflect what you heard and ask permission to explore strategies that may address the client’s concern.' },
    { type: 'ul', items: [
      'Begin with the topic most relevant to the client’s situation — not all five questions at once',
      'Clarify the priority before comparing approaches',
      'Review benefits, tradeoffs, liquidity, time horizon, guarantees and costs before deciding whether anything fits',
    ] },
    { type: 'download', mode: 'open', title: 'Retirement Protection Conversation Guide', sub: 'For financial professional use only', href: GUIDE_PDF },
    { type: 'download', mode: 'open', title: 'Retirement Protection Checkup', sub: 'Client-shareable educational resource', href: CHECKUP_PDF },
    { type: 'pills', items: [
      { variant: 'mint', label: 'View the campaign page', onClick: () => { window.location.hash = 'protection-for-whats-next' } },
      { variant: 'ghost', label: 'Download the Guide', onClick: () => window.open(GUIDE_PDF, '_blank', 'noopener,noreferrer') },
    ] },
  ],
  sidebar: {
    text: 'Get the Guide and Checkup in one place.',
    label: 'Protection for What’s Next',
    onClick: () => { window.location.hash = 'protection-for-whats-next' },
  },
  cta: {
    eyebrow: "Protection for What's Next",
    title: 'Download the full',
    titleAccent: 'Retirement Protection Toolkit',
    body: 'Guide for you. Checkup for your clients. Use the question most relevant to your next meeting.',
    label: 'Download Toolkit',
    onClick: () => window.open(assetUrl('assets/downloads/retirement-protection-toolkit.pdf'), '_blank', 'noopener,noreferrer'),
  },
}

export default function BlogProtectionAgentArticlePage() {
  return <ArticleTemplatePage post={POST} />
}
