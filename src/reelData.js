// Sample titles for the reel strips and UGC wall. Replace with your real work.
const VIDEO_SET = [
  ['Launch reel', 'A hook-first 20 second reel built for a product launch'],
  ['Product drop', 'Glossy product shots cut to a trending beat'],
  ['Founder story', 'A face-to-camera story that builds trust fast'],
  ['Festive offer', 'Seasonal creative made to convert'],
  ['Before and after', 'A proof-led transformation edit'],
  ['Customer review', 'UGC style testimonial cut for paid ads'],
  ['Behind the scenes', 'Raw, real moments that feel human'],
  ['Trend remix', 'A native format riding a live trend'],
];
const GROWTH_SET = [
  ['Traffic jump', 'How a content and technical plan lifted organic visits'],
  ['Store redesign', 'A faster storefront that turned browsers into buyers'],
  ['Lead funnel', 'A landing page and ad flow that cut cost per lead'],
  ['Local push', 'Map pack and review work for a multi-branch brand'],
  ['Ad scale-up', 'Creative testing that scaled spend without losing return'],
  ['Landing page', 'One clear page, one clear action, better conversion'],
  ['Checkout fix', 'Small checkout changes, a big drop in abandonment'],
  ['Brand refresh', 'A sharper identity rolled out across every channel'],
];
const VIDEO_KEYS = ['video', 'ugc', 'smm', 'influencer', 'graphic'];
export const reelItems = (key) => (VIDEO_KEYS.includes(key) ? VIDEO_SET : GROWTH_SET).map(([t, line]) => ({ t, line }));
export const allReels = VIDEO_SET.map(([t, line]) => ({ t, line }));

export const UGC = [
  { label: 'Product videos', handle: '@sample.brand', cap: 'Glow that lasts all day', likes: '24.1K' },
  { label: 'UGC content', handle: '@real.review', cap: 'Honest review, day 14', likes: '18.6K' },
  { label: 'Try-on', handle: '@style.sample', cap: 'Three looks, one drop', likes: '31.9K' },
  { label: 'Unboxing', handle: '@unbox.daily', cap: 'You will not believe the box', likes: '12.4K' },
  { label: 'Ad creatives', handle: '@offer.sample', cap: 'Today only, 30% off', likes: '9.8K' },
];

export const PACKAGES = [
  { t: 'Starter', d: 'One bold idea, turned into content people stop for', pts: ['One hero reel or ad creative, 15 to 30 seconds', 'Strategy, scripting and full post-production', 'Vertical, square and wide exports', 'Two feedback rounds at preview and final', 'Ready in 1 to 2 weeks, rush option available'], foot: 'A focused start for your next launch' },
  { t: 'Growth', d: 'A connected set of assets that takes your launch further', pts: ['4 to 8 videos built around one campaign idea', 'Hooks, cutdowns and variants for organic and paid', 'UGC, motion graphics and design in one workflow', 'Landing page and tracking set-up included', 'Phased delivery over 3 to 6 weeks'], foot: 'One visual world across every touchpoint', hot: true },
  { t: 'Studio', d: 'Your ongoing growth team, ready for the next brief', pts: ['A dedicated team and agreed monthly output', 'Content, ads, SEO and reporting in one place', 'Priority production and weekly check-ins', 'A monthly review to shape the next batch', 'Start with 3 months, then continue monthly'], foot: 'Keep growing without hiring in-house' },
];

export const PLATFORMS = ['Google', 'Meta', 'YouTube', 'Instagram', 'Shopify', 'WordPress', 'LinkedIn', 'WhatsApp', 'Analytics', 'TikTok'];
