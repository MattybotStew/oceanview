// Designed pages ported from the local WordPress site (oceanview.local).
// Content is generated from the live local pages; see docs/LOCAL_PAGE_PORT.md.
import linkMap from './linkMap.json'

// Route -> document title (kept lightweight so JSON payloads load on demand)
export const LOCAL_PAGE_TITLES = {
  'cetera-advisor-resources': 'Cetera Advisor Resources',
  'conversion': 'Conversion Page',
  'fia-myga-sales-tools': 'FIA & MYGA Sales Tools',
  'get-appointed-now': 'Get Appointed Now',
  'harbourview-myga-or-currentrate-myga': 'How Oceanview MYGAs Compare',
  'join-our-email-list': 'Consumer Inquiry',
  'leave-a-legacy': 'Meet John and Betty: A Hypothetical FIA Case Study',
  'lpl-advisor-resources': 'LPL Advisor Resources',
  'myga-sales-tools': 'MYGA Sales Tools for Insurance Agents',
  'equal-weight-allocation': 'Equal Weight Allocation Option',
  'fixed-interest-strategy-fia-oceanview': 'FIA Fixed Interest Strategy',
  'msci-world-fixed-indexed-annuity': 'MSCI World FIA Crediting Strategy',
  'fia-annuity-rates': 'Introductory Harbourview FIA Rates',
  'thought-leadership-lp': 'Thought Leadership',
  'thought-leadership-navigating-your-retirement': 'Thought Leadership - Navigating Your Retirement',
  'topsider-fia-contact-page': 'Topsider FIA Contact Page',
  'topsider-fia-illustration-page': 'Topsider FIA Illustration Page',
  'webinar-karen-hao': 'Webinar Karen Hao',
}

// Repo route -> lazy loader for ported page JSON
export const LOCAL_PAGE_LOADERS = {
  'cetera-advisor-resources': () => import('./cetera-advisor-resources.json'),
  'conversion': () => import('./conversion.json'),
  'fia-myga-sales-tools': () => import('./fia-myga-sales-tools.json'),
  'get-appointed-now': () => import('./get-appointed-now.json'),
  'harbourview-myga-or-currentrate-myga': () => import('./harbourview-myga-or-currentrate-myga.json'),
  'join-our-email-list': () => import('./join-our-email-list.json'),
  'leave-a-legacy': () => import('./leave-a-legacy.json'),
  'lpl-advisor-resources': () => import('./lpl-advisor-resources.json'),
  'myga-sales-tools': () => import('./myga-sales-tools.json'),
  'equal-weight-allocation': () => import('./products-equal-weight-allocation.json'),
  'fixed-interest-strategy-fia-oceanview': () => import('./products-fixed-interest-strategy-fia-oceanview.json'),
  'msci-world-fixed-indexed-annuity': () => import('./products-msci-world-fixed-indexed-annuity.json'),
  'fia-annuity-rates': () => import('./professionals-fia-annuity-rates.json'),
  'thought-leadership-lp': () => import('./thought-leadership-lp.json'),
  'thought-leadership-navigating-your-retirement': () => import('./thought-leadership-navigating-your-retirement.json'),
  'topsider-fia-contact-page': () => import('./topsider-fia-contact-page.json'),
  'topsider-fia-illustration-page': () => import('./topsider-fia-illustration-page.json'),
  'webinar-karen-hao': () => import('./webinar-karen-hao.json'),
}

// Local path (as written in WP links) -> repo route, for every local page we know about.
// Ported pages are added from their route names; the rest come from linkMap.json.
const PORTED_PATHS = {
  '/cetera-advisor-resources/': 'cetera-advisor-resources',
  '/conversion/': 'conversion',
  '/fia-myga-sales-tools/': 'fia-myga-sales-tools',
  '/get-appointed-now/': 'get-appointed-now',
  '/harbourview-myga-or-currentrate-myga/': 'harbourview-myga-or-currentrate-myga',
  '/join-our-email-list/': 'join-our-email-list',
  '/leave-a-legacy/': 'leave-a-legacy',
  '/lpl-advisor-resources/': 'lpl-advisor-resources',
  '/myga-sales-tools/': 'myga-sales-tools',
  '/pickleball/': 'pickleball',
  '/products/equal-weight-allocation/': 'equal-weight-allocation',
  '/products/fixed-interest-strategy-fia-oceanview/': 'fixed-interest-strategy-fia-oceanview',
  '/products/msci-world-fixed-indexed-annuity/': 'msci-world-fixed-indexed-annuity',
  '/professionals/fia-annuity-rates/': 'fia-annuity-rates',
  '/thought-leadership-lp/': 'thought-leadership-lp',
  '/thought-leadership-navigating-your-retirement/': 'thought-leadership-navigating-your-retirement',
  '/topsider-fia-contact-page/': 'topsider-fia-contact-page',
  '/topsider-fia-illustration-page/': 'topsider-fia-illustration-page',
  '/webinar-karen-hao/': 'webinar-karen-hao',
}

const ROUTE_FOR_PATH = { ...linkMap, ...PORTED_PATHS }

// Resolve a link from local WP content to a repo target.
// Returns { kind: 'route', hash } | { kind: 'external', href } | { kind: 'none' }
export function resolveLocalLink(href) {
  if (!href) return { kind: 'none' }
  if (href.startsWith('#')) return { kind: 'none' }
  const isLocal = /^(https?:)?\/\/(oceanview\.local|oceanviewstg\.wpengine\.com|www\.oceanviewlife\.com|oceanviewlife\.com)(\/|$)/i.test(href) || (href.startsWith('/') && !href.startsWith('//'))
  if (!isLocal) {
    return { kind: 'external', href: href.startsWith('//') ? 'https:' + href : href }
  }
  let path = href.replace(/^(https?:)?\/\/[^/]+/i, '')
  if (!path.endsWith('/')) path += '/'
  if (ROUTE_FOR_PATH[path] !== undefined) return { kind: 'route', hash: ROUTE_FOR_PATH[path] }
  return { kind: 'none' }
}
