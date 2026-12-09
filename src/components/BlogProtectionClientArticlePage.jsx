// BlogProtectionClientArticlePage.jsx — Client article for the Protection for What's Next campaign
// Route: #blog-retirement-protection-client
// Renders through the shared ArticleTemplatePage (post layout).
import { assetUrl } from './common.jsx'
import ArticleTemplatePage from './ArticleTemplatePage.jsx'

const CHECKUP_PDF = assetUrl('assets/downloads/retirement-protection-checkup.pdf')

const QUESTIONS = [
  {
    title: 'Predictable income',
    question: 'Do you know how much of your expected retirement income is predictable and how much may change from year to year?',
  },
  {
    title: 'Market resilience',
    question: 'Could your plan continue to cover essential expenses during a prolonged market decline without forcing an unwanted change in strategy?',
  },
  {
    title: 'Interest-rate uncertainty',
    question: 'Have you considered how changing interest rates could affect your savings, reinvestment decisions and income plan?',
  },
  {
    title: 'Income that lasts',
    question: 'Have you considered how long your retirement income may need to last, including the possibility of living longer than expected?',
  },
  {
    title: 'A balanced role for every dollar',
    question: 'Have you decided how much of your savings should be available for near-term needs, positioned for growth, protected from market swings or used to support income?',
  },
]

const POST = {
  layout: 'post',
  backHash: 'blog',
  backLabel: 'Back to Blog',
  eyebrow: 'Retirement Planning',
  title: 'Five Questions to Ask About Protecting Your Retirement Plan',
  titleMaxWidth: 680,
  date: 'September 1, 2026',
  blocks: [
    { type: 'p', text: 'A strong retirement plan is about more than how savings can grow. It is also about what you can count on, what may change and where a thoughtful conversation with your financial professional may help.' },
    { type: 'p', text: 'These five questions — drawn from Oceanview’s Retirement Protection Checkup — are intended for general educational purposes. There are no right or wrong answers. A “Partly” or “Not yet” response does not mean your plan is off track; it simply highlights an area where additional discussion may be useful.' },
    { type: 'image', src: assetUrl('assets/family.png'), alt: 'Family planning together for retirement' },
    { type: 'qa', items: QUESTIONS },
    { type: 'p', variant: 'note', text: 'Share the Checkup with your financial professional and use the question most relevant to your situation. Before deciding on any strategy, review potential benefits, tradeoffs, liquidity, time horizon, guarantees and costs together.' },
    { type: 'pills', items: [
      { variant: 'mint', label: 'Download the Checkup', onClick: () => window.open(CHECKUP_PDF, '_blank', 'noopener,noreferrer') },
      { variant: 'ghost', label: 'Talk to a professional', onClick: () => { window.location.hash = 'contact' } },
    ] },
  ],
  sidebar: {
    text: 'Explore retirement resources designed for individuals.',
    label: 'Retirement Resources',
    onClick: () => { window.location.hash = 'individuals' },
  },
  cta: {
    eyebrow: 'Get Started',
    title: 'Questions about your',
    titleAccent: 'retirement plan?',
    body: 'Connect with a financial professional or contact Oceanview to learn more about retirement savings and income solutions.',
    label: 'Contact Us',
    onClick: () => { window.location.hash = 'contact' },
  },
}

export default function BlogProtectionClientArticlePage() {
  return <ArticleTemplatePage post={POST} />
}
