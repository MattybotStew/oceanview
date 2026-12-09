// Designed pages ported from the local WordPress site (oceanview.local).
// Content is generated from the live local pages; see docs/LOCAL_PAGE_PORT.md.
import linkMap from './linkMap.json'
import cetera from './cetera-advisor-resources.json'
import conversion from './conversion.json'
import fiaMygaTools from './fia-myga-sales-tools.json'
import getAppointed from './get-appointed-now.json'
import mygaCompare from './harbourview-myga-or-currentrate-myga.json'
import joinList from './join-our-email-list.json'
import legacy from './leave-a-legacy.json'
import lpl from './lpl-advisor-resources.json'
import mygaTools from './myga-sales-tools.json'
import pickleball from './pickleball.json'
import equalWeight from './products-equal-weight-allocation.json'
import fixedInterest from './products-fixed-interest-strategy-fia-oceanview.json'
import msci from './products-msci-world-fixed-indexed-annuity.json'
import fiaRates from './professionals-fia-annuity-rates.json'
import thoughtLp from './thought-leadership-lp.json'
import thoughtRetire from './thought-leadership-navigating-your-retirement.json'
import topsiderContact from './topsider-fia-contact-page.json'
import topsiderIllustration from './topsider-fia-illustration-page.json'
import webinar from './webinar-karen-hao.json'

// Repo route -> ported page data
export const LOCAL_PAGES = {
  'cetera-advisor-resources': cetera,
  'conversion': conversion,
  'fia-myga-sales-tools': fiaMygaTools,
  // The nav's "Sales Tools" points at local's /fia-sales-tools/; use the ported local page
  // so the content matches local (the old custom SalesToolsPage is left in the tree unused).
  'sales-tools': fiaMygaTools,
  'get-appointed-now': getAppointed,
  'harbourview-myga-or-currentrate-myga': mygaCompare,
  'join-our-email-list': joinList,
  'leave-a-legacy': legacy,
  'lpl-advisor-resources': lpl,
  'myga-sales-tools': mygaTools,
  'pickleball': pickleball,
  'equal-weight-allocation': equalWeight,
  'fixed-interest-strategy-fia-oceanview': fixedInterest,
  'msci-world-fixed-indexed-annuity': msci,
  'fia-annuity-rates': fiaRates,
  'thought-leadership-lp': thoughtLp,
  'thought-leadership-navigating-your-retirement': thoughtRetire,
  'topsider-fia-contact-page': topsiderContact,
  'topsider-fia-illustration-page': topsiderIllustration,
  'webinar-karen-hao': webinar,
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
