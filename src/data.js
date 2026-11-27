import base from './baseData.json';
import { industries, caseStudies } from './industryData.js';
export const allServices = base.services;
export const services = base.services.filter((s) => !s.sub);
export const subsOf = (k) => base.services.filter((s) => s.parent === k);
export const posts = base.posts;
export const roles = base.roles;
export { industries, caseStudies };
export const svcByKey = Object.fromEntries(allServices.map((s) => [s.key, s]));
export const WHY = [
  ['Performance first', 'Every plan is built around measurable outcomes, not vanity numbers.'],
  ['Data-driven decisions', 'Campaigns are guided by real performance data and tested all the time.'],
  ['One accountable team', 'Strategy, creative and development under one roof, with no hand-offs.'],
  ['Transparent reporting', 'A clear monthly report on what we did, why, and what it delivered.'],
  ['Honest advice', 'If something will not work for your business, we tell you before you spend.'],
  ['Reliable delivery', 'Structured processes that keep projects moving on time.'],
];
