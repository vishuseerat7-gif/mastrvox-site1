import { services, industries, caseStudies, posts } from './data.js';

// One navigation model for both the React header and the home page header (plain HTML island).
export const NAV = [
  { label: 'Services', to: '/services', cols: 2, head: 'Services', all: 'All services', items: services.map((s) => ({ t: s.name, to: `/services/${s.key}`, go: `s-${s.key}` })) },
  { label: 'Industries', to: '/industries', cols: 3, head: 'Industries', all: 'All industries', items: industries.map((s) => ({ t: s.name, to: `/industries/${s.key}`, go: `i-${s.key}` })) },
  { label: 'Case Studies', to: '/case-studies', cols: 1, head: 'Case studies', all: 'All case studies', items: caseStudies.map((s) => ({ t: s.title, to: `/case-studies/${s.key}`, go: `c-${s.key}` })) },
  { label: 'Viral Reels', reels: true, badge: 'NEW' },
  { label: 'Insights', to: '/blog', cols: 1, head: 'Insights', all: 'All insights', items: posts.map((s) => ({ t: s.title, to: `/blog/${s.key}`, go: `p-${s.key}` })) },
  { label: 'About', to: '/about', cols: 1, head: 'Company', items: [
    { t: 'About us', to: '/about', go: 'about' }, { t: 'Our projects', to: '/projects', go: 'projects-page' }, { t: 'Careers', to: '/careers', go: 'careers' },
    { t: 'Contact', to: '/contact', go: 'contact-page' }, { t: 'Sitemap', to: '/sitemap', go: 'sitemap' }] },
];

const ARR = '<svg class="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M8 7h9v9"/></svg>';

// HTML version for the home island
export function navHtml() {
  const lis = NAV.map((n) => {
    if (n.reels) return `<li><a data-go="reels" href="#reels">${n.label}<i class="nw">${n.badge}</i></a></li>`;
    const dd = `<div class="dd"><div class="ddi c${n.cols}"><span class="ddh">${n.head}</span>${n.items.map((i) => `<a data-go="${i.go}" href="#${i.to}">${i.t}</a>`).join('')}${n.all ? `<a class="dda" data-go="${n.to.slice(1) === 'case-studies' ? 'projects' : n.to.slice(1) === 'blog' ? 'blog' : n.to.slice(1)}" href="#${n.to}">${n.all} →</a>` : ''}</div></div>`;
    return `<li class="hasdd"><a data-go="${n.to === '/case-studies' ? 'projects' : n.to.slice(1)}" href="#${n.to}">${n.label}<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></a>${dd}</li>`;
  }).join('');
  return `<span class="pill" id="pill" aria-hidden="true"></span>${lis}`;
}
export const ctaHtml = `Book Audit ${ARR}`;
