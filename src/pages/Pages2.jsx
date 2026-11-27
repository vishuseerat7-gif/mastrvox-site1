import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { Sec, SHead, Rows, Chips, Accordion, CTA, Arrow, usePageTitle } from '../components/ui.jsx';
import { Media, Marquee, Stats, Zig, Rail, Ghost } from '../components/blocks.jsx';
import { CollageHero, Coverflow, Gx, LogoStrip, ReelStrip, UgcWall, Packages, Showreel, Promo, Duo, Stories } from '../components/flame.jsx';
import { reelItems, allReels } from '../reelData.js';
import { services, allServices, subsOf, svcByKey, industries, caseStudies, posts, roles, WHY } from '../data.js';

const SVC_ART = {
  seo: ['serp', 'web', 'chart', 'social'], ecommerce: ['store', 'ads', 'chart', 'ugc'], web: ['web', 'design', 'chart', 'store'],
  graphic: ['design', 'social', 'ads', 'web'], video: ['video', 'reel', 'ads', 'social'], ugc: ['ugc', 'reel', 'social', 'ads'],
  smm: ['social', 'reel', 'influ', 'chart'], performance: ['chart', 'ads', 'serp', 'store'], influencer: ['influ', 'reel', 'ugc', 'social'],
};
const CHIP = { seo: ['+240%', 'organic traffic (sample)'], ecommerce: ['3.8x', 'return on ad spend (sample)'], web: ['0.9s', 'average load time (sample)'], graphic: ['1 month', 'identity to launch (sample)'], video: ['1.2M', 'views on one reel (sample)'], ugc: ['4.6x', 'cheaper than studio ads (sample)'], smm: ['+180%', 'engagement lift (sample)'], performance: ['-42%', 'cost per lead (sample)'], influencer: ['85K', 'reach per creator (sample)'] };
const SVC_STATS = [[120, '+', 'Projects delivered (sample)'], [48, '+', 'Happy clients (sample)'], [3, 'x', 'Average return on spend (sample)'], [6, '', 'Industries covered (sample)']];
const PA = { seo: 0, ecommerce: 4, web: 0, graphic: 2, video: 3, ugc: 1, smm: 2, performance: 4, influencer: 1 };
const num = (i) => String(i + 1).padStart(2, '0');
const H = ({ a, b, p, to, lt }) => (<div className="shead fhead rv"><div><h2>{a} <Gx>{b}</Gx></h2>{p && <p>{p}</p>}</div>{to && <Link className="pill" to={to}>{lt} <Arrow /></Link>}</div>);

/* ───────── SERVICES ───────── */
export function ServicesIndex() {
  usePageTitle('Services');
  return (<>
    <CollageHero eyebrow="Services" title={'Nine services.\nOne growth system.'} lede="Search, social, paid, video, design and web, planned together so every channel supports the others." art="chart" pa={0} name="services-hero" chip={['9', 'services, one team']} ctas={false} />
    <LogoStrip />
    <Sec variant="alt"><div className="shead rv cen"><span className="eyebrow">Design showcase</span><h2>Poster work built to <Gx>hold attention.</Gx></h2></div><Coverflow /></Sec>
    <Sec><H a="Our selected" b="work" to="/case-studies" lt="See more work" />
      <ReelStrip items={allReels} prefix="reel" cta={null} /></Sec>
    <Sec><H a="Our" b="services" p="Tap a service to preview it, tap again to open it." />
      <ReelStrip items={services.map((s) => ({ t: s.name, line: s.lede, to: `/services/${s.key}` }))} prefix="svc" cta={null} /></Sec>
    <Sec><H a="Production" b="packages" p="Sample packages. Scope and pricing are agreed after a short call." /><Packages /></Sec>
    <Sec><H a="How we" b="make it" p="The ideas, the craft and the stories behind our projects." /><Stories items={allReels} /></Sec>
    <Sec><Promo /></Sec>
    <Sec><Duo /></Sec>
    <Sec><Stats items={SVC_STATS} /></Sec>
    <Sec><SHead eyebrow="Why MASTRVOX" title="Built differently. Focused on your growth." /><Rows items={WHY.map(([t, d]) => ({ t, d }))} /></Sec>
    <CTA />
  </>);
}

export function ServicePage() {
  const { key } = useParams();
  const s = svcByKey[key];
  usePageTitle(s && s.name);
  if (!s) return <Navigate to="/404" replace />;
  const pk = s.parent || s.key;
  const arts = SVC_ART[pk];
  const inds = industries.filter((i) => i.svc.includes(pk));
  const cases = caseStudies.filter((c) => c.svc.includes(pk)).slice(0, 2);
  const subs = subsOf(s.key);
  const siblings = s.parent ? allServices.filter((x) => x.parent === s.parent && x.key !== s.key) : [];
  const parent = s.parent ? svcByKey[s.parent] : null;
  return (<>
    <CollageHero eyebrow={s.tag.toUpperCase()} title={s.h1} lede={s.lede} art={arts[0]} pa={PA[pk]} name={`service-${s.key}`} chip={CHIP[pk]} />
    <Marquee items={[s.name, ...s.pillars.map((p) => p.t)]} />
    <Sec><Stats items={SVC_STATS} /></Sec>
    {(subs.length > 0 || siblings.length > 0) && <Sec><H a={subs.length ? 'A dedicated page for' : 'More from'} b={subs.length ? 'every specialism' : (parent ? parent.name : '')} p="Pick the part of the system you need most." />
      <div className="tg4">{(subs.length ? subs : siblings).map((x, n) => (<Link key={x.key} to={`/services/${x.key}`} className="tile2 sc4 rv"><Media pa={n + 1} name={`svc-${x.key}`} ratio="4/5" /><span className="tn">{num(n)}</span><h3>{x.name}</h3></Link>))}</div></Sec>}
    <Sec variant="alt"><H ghost="WHAT WE DO" eyebrow="What we do" a="One connected system," b="not scattered tasks" />
      <Zig items={s.pillars.map((p, i) => ({ t: p.t, d: p.d, art: arts[i % arts.length], name: `${s.key}-${i + 1}`, video: i === 1 }))} /></Sec>
    <Sec><H ghost="WORK" eyebrow="Selected work" a={`${s.name}`} b="in action" p="Sample reels. Drop your own videos into public/media and they play here." />
      <ReelStrip items={reelItems(s.key)} prefix={`reel-${s.key}`} /></Sec>
    <Sec variant="red"><H ghost="PROCESS" eyebrow="Our process" a={`How a ${s.name.length <= 4 ? s.name : s.name.toLowerCase()} project`} b="runs" />
      <Showreel name={`${s.key}-showreel`} art={arts[2]} caption={`Watch how we work (add public/media/${s.key}-showreel.mp4)`} />
      <div className="psteps">{s.steps.map((p, i) => <div className="pstep rv" key={i}><span className="n">{num(i)}</span><h3>{p.t}</h3><p>{p.d}</p></div>)}</div></Sec>
    <Sec variant="alt"><div className="shead rv cen"><span className="eyebrow">Design showcase</span><h2>Creative built to <Gx>hold attention.</Gx></h2></div><Coverflow prefix={`poster-${s.key}`} /></Sec>
    <Sec><Promo /></Sec>
    <Sec variant="alt"><H ghost="INDUSTRIES" eyebrow="Industries" a={`${s.name} built for`} b="every business" />
      <Rail items={inds.map((i) => ({ t: i.name, to: `/industries/${i.key}`, name: `industry-${i.key}` }))} /></Sec>
    <Sec><H ghost="PACKAGES" eyebrow="Packages" a="Choose how you" b="want to start" p="Sample packages. Scope and pricing are agreed after a short call." /><Packages /></Sec>
    <Sec><H a={`Why choose us for`} b={s.name} p="Six reasons teams stay with us." /><Rows items={WHY.map(([t, d]) => ({ t, d }))} /></Sec>
    <Sec variant="alt"><SHead eyebrow="Tools" title="The tools behind every result." text="Platforms we use to plan, run and report on every project." /><Chips items={s.tools} /></Sec>
    {cases.length > 0 && <Sec><H ghost="PROOF" eyebrow="Proof" a="Work that moved" b="the numbers" />
      <div className="tg3" style={{ gridTemplateColumns: 'repeat(2,1fr)' }}>{cases.map((c, i) => (
        <Link key={c.key} to={`/case-studies/${c.key}`} className="tile2 rv"><Media scene={i + 2} name={`case-${c.key}`} video ratio="16/10" /><span className="tn">{c.cat.toUpperCase()}</span><h3>{c.title}</h3><p>{c.line}</p><span className="go">{c.metric} {c.label} <Arrow /></span></Link>))}</div></Sec>}
    <Sec variant="alt"><div className="fq2"><SHead eyebrow="FAQ" title={`${s.name}, answered simply.`} /><Accordion items={s.faq} /></div></Sec>
    <CTA />
  </>);
}

/* ───────── INDUSTRIES ───────── */
export function IndustriesIndex() {
  usePageTitle('Industries');
  return (<>
    <CollageHero eyebrow="Industries" title={'Growth built for\nevery industry.'} lede="Marketing and technology solutions shaped around your market, your customers and your business goals." art="team" name="industries-hero" chip={['24', 'industries served']} ctas={false} />
    <Marquee items={industries.slice(0, 12).map((i) => i.name)} tone="gold" />
    <Sec><H ghost="INDUSTRIES" eyebrow="Who we work with" a="Twenty-four industries," b="one way of working" />
      <div className="tg4">{industries.map((i, n) => (
        <Link key={i.key} to={`/industries/${i.key}`} className="tile2 sc4 rv"><Media scene={n} name={`industry-${i.key}`} ratio="4/5" /><span className="tn">{num(n)}</span><h3>{i.name}</h3></Link>))}</div></Sec>
    <CTA />
  </>);
}

export function IndustryPage() {
  const { key } = useParams();
  const ind = industries.find((i) => i.key === key);
  usePageTitle(ind && `${ind.name} marketing`);
  if (!ind) return <Navigate to="/404" replace />;
  const idx = industries.indexOf(ind);
  const lead = ind.svc.map((k) => svcByKey[k]);
  const related = industries.filter((i) => i.key !== ind.key && i.svc.some((k) => ind.svc.includes(k))).slice(0, 8);
  const cs = caseStudies.filter((c) => c.svc.some((k) => ind.svc.includes(k)))[0] || caseStudies[0];
  const n = ind.name.toLowerCase();
  const faq = [
    { q: `What does marketing for ${n} usually cost?`, a: 'It depends on your goals, market and the channels we use. After a short call we suggest a realistic starting plan and budget, with the results to expect.' },
    { q: `Have you worked with ${n} before?`, a: 'We bring a proven playbook across industries and tailor it to yours. Examples and numbers on this site are samples; ask us for relevant references on the call.' },
    { q: 'How soon will we see results?', a: 'Paid campaigns can show early signals within weeks. SEO and brand work compound over three to six months. We agree clear milestones up front.' },
  ];
  return (<>
    <CollageHero eyebrow="Industry" title={`${ind.name}\nmarketing that works.`} lede={ind.line} art={SVC_ART[ind.svc[0]][0]} name={`industry-${ind.key}`} chip={['24/7', 'always-on growth']} />
    <Marquee items={lead.map((s) => s.name)} tone="gold" />
    <Sec><div className="shead hasghost rv"><Ghost>THE PICTURE</Ghost><span className="eyebrow">The picture</span><h2>What we see in this industry.</h2></div>
      <div className="two"><div className="rv"><h3>The challenge</h3><p>{ind.challenge}</p></div><div className="rv"><h3>What winning looks like</h3><p>{ind.win}</p></div></div></Sec>
    <Sec variant="alt"><div className="shead hasghost rv"><Ghost>START</Ghost><span className="eyebrow">How we help</span><h2>{`Where we start for ${n}.`}</h2></div>
      <Zig items={lead.map((s, i) => ({ t: s.name, d: s.pillars[0].d, to: `/services/${s.key}`, art: SVC_ART[s.key][0], name: `${ind.key}-${s.key}`, video: i === 0 }))} /></Sec>
    <Sec><H a={`What holds ${n}`} b="brands back" p="The problems we usually find in the first audit." />
      <Rows items={[{ t: 'Unclear positioning', d: `Many ${n} brands look and sound alike, so customers cannot see why to choose them.` }, { t: 'Weak tracking', d: 'Without clean tracking it is hard to know which channel is actually producing enquiries.' }, { t: 'Slow, confusing pages', d: 'A site that is slow on mobile or unclear about the next step loses buyers quickly.' }, { t: 'Inconsistent content', d: 'Bursts of activity followed by silence stop momentum from building.' }]} /></Sec>
    <Sec variant="red"><div className="shead hasghost rv"><Ghost>OUR PLAN</Ghost><span className="eyebrow">Our approach</span><h2>A simple four-step plan.</h2></div>
      <div className="psteps" style={{ gridTemplateColumns: 'repeat(4,1fr)' }}>{[['Audit', 'We review your market, competitors, tracking and current results.'], ['Plan', 'A focused plan with clear priorities, budget and targets.'], ['Execute', 'Campaigns, content and site work go live in tested steps.'], ['Report and refine', 'Plain-language reporting and weekly improvements.']].map(([t, d], i) => <div className="pstep rv" key={i}><span className="n">{num(i)}</span><h3>{t}</h3><p>{d}</p></div>)}</div></Sec>
    <Sec><H ghost="WORK" eyebrow="Selected work" a={`${ind.name}`} b="reels" p="Sample reels. Replace with your real work." /><ReelStrip items={reelItems(ind.svc[0])} prefix={`reel-ind-${ind.key}`} /></Sec>
    <Sec variant="alt"><H ghost="CONTENT" eyebrow="Creative" a="Content that fits" b={`${n}`} /><UgcWall prefix={`ugc-ind-${ind.key}`} /></Sec>
    <Sec><SHead eyebrow="Proof" title="A project like yours." />
      <Link to={`/case-studies/${cs.key}`} className="cr rv"><div className="cr-m"><Media scene={idx} name={`case-${cs.key}`} video ratio="16/10" /></div><div><span className="tg">{cs.cat}</span><h3>{cs.title}</h3><p>{cs.line}</p><span className="big">{cs.metric}<small>{cs.label} (sample)</small></span></div></Link></Sec>
    <Sec variant="alt"><div className="shead hasghost rv"><Ghost>RELATED</Ghost><span className="eyebrow">Related</span><h2>Other industries we serve.</h2></div>
      <Rail items={related.map((i) => ({ t: i.name, to: `/industries/${i.key}`, name: `industry-${i.key}`, off: 3 }))} /></Sec>
    <Sec><div className="fq2"><SHead eyebrow="FAQ" title={`${ind.name}, answered simply.`} /><Accordion items={faq} /></div></Sec>
    <CTA />
  </>);
}

/* ───────── CASE STUDIES ───────── */
export function CaseIndex() {
  usePageTitle('Case studies');
  return (<>
    <CollageHero eyebrow="Case studies" title={'Work that turned attention\ninto results.'} lede="A look at the kind of work we do. Figures and names below are samples. Replace them with your real projects." art="reel" phoneArt="social" name="cases-hero" chip={['6', 'projects, 6 industries']} ctas={false} />
    <Marquee items={caseStudies.map((c) => c.title)} tone="red" />
    <Sec variant="alt"><H ghost="REELS" eyebrow="Watch" a="Our work," b="in motion" p="Sample reels. Replace with your own." /><ReelStrip items={caseStudies.map((c) => ({ t: c.title, line: c.line }))} prefix="case" cta={null} /></Sec>
    <Sec><H ghost="WORK" eyebrow="Selected work" a="Six projects," b="six industries" p="Sample figures. Replace with your own." />
      <div>{caseStudies.map((c, i) => (
        <Link to={`/case-studies/${c.key}`} className="cr rv" key={c.key}>
          <div className="cr-m"><Media scene={i} name={`case-${c.key}`} video ratio="16/10" /></div>
          <div><span className="tg">{num(i)} · {c.cat}</span><h3>{c.title}</h3><p>{c.line}</p><span className="big">{c.metric}<small>{c.label}</small></span></div>
        </Link>))}</div></Sec>
    <CTA />
  </>);
}

export function CasePage() {
  const { key } = useParams();
  const c = caseStudies.find((x) => x.key === key);
  usePageTitle(c && c.title);
  if (!c) return <Navigate to="/404" replace />;
  const idx = caseStudies.indexOf(c); const next = caseStudies[(idx + 1) % caseStudies.length];
  const a = SVC_ART[c.svc[0]];
  return (<>
    <CollageHero eyebrow={`Case study · ${c.cat}`} title={c.title} lede={c.line} art={a[0]} name={`case-${c.key}`} video chip={[c.metric, c.label]} ctas={false} />
    <Sec><Stats items={[[parseInt(c.metric.replace(/\D/g, '')) || 1, c.metric.replace(/[\d.+\-]/g, ''), c.label + ' (sample)', c.metric.startsWith('+') ? '+' : ''], [c.svc.length, '', 'Services used'], [30, ' days', 'To first results (sample)'], [100, '%', 'Tracked end to end']]} /></Sec>
    <Sec><Showreel name={`case-${c.key}-reel`} art={a[1]} ratio="21/9" caption={`${c.title} (add public/media/case-${c.key}-reel.mp4)`} /></Sec>
    <Sec variant="alt"><div className="shead hasghost rv"><Ghost>CHALLENGE</Ghost><span className="eyebrow">The challenge</span><h2>Where we started.</h2></div><p className="lead2 rv">{c.challenge}</p></Sec>
    <Sec variant="red"><div className="shead hasghost rv"><Ghost>APPROACH</Ghost><span className="eyebrow">Our approach</span><h2>What we did.</h2></div>
      <div className="psteps">{c.approach.map((t, i) => <div className="pstep rv" key={i}><span className="n">{num(i)}</span><h3>Step {i + 1}</h3><p>{t}</p></div>)}</div>
      <div className="trio"><Media art={a[0]} name={`case-${c.key}-1`} ratio="4/3" /><Media art={a[1]} name={`case-${c.key}-2`} ratio="4/3" /><Media art={a[2]} name={`case-${c.key}-3`} ratio="4/3" /></div></Sec>
    <Sec><div className="shead hasghost rv"><Ghost>RESULTS</Ghost><span className="eyebrow">Results</span><h2>What it delivered.</h2><p>Sample results. Replace with your real numbers.</p></div><Rows items={c.results.map((r, i) => ({ t: `Result ${i + 1}`, d: r }))} /></Sec>
    <Sec><H ghost="CREATIVE" eyebrow="Creative" a="Content made for" b="this campaign" /><UgcWall prefix={`ugc-case-${c.key}`} /></Sec>
    <Sec variant="alt"><SHead eyebrow="Services used" title="The mix behind this result." />
      <Chips items={c.svc.map((k) => ({ t: svcByKey[k].name, to: `/services/${k}` }))} />
      <p className="nextcs rv"><Link className="btn gold" to={`/case-studies/${next.key}`}>Next: {next.title} <Arrow /></Link></p></Sec>
    <CTA />
  </>);
}

/* ───────── BLOG ───────── */
const CAT_ART = { SEO: 'serp', 'E-COMMERCE': 'store', INFLUENCER: 'influ' };
export function BlogIndex() {
  usePageTitle('Insights');
  return (<>
    <CollageHero eyebrow="Insights" title={'Ideas built for\nwhat’s next.'} lede="Practical marketing, creative and growth notes for ambitious brands. Sample articles. Replace with your own." art="social" phoneArt="reel" name="blog-hero" chip={['3', 'fresh reads']} ctas={false} />
    <Sec><div className="shead hasghost rv"><Ghost>INSIGHTS</Ghost><span className="eyebrow">Latest</span><h2>Read, learn, grow.</h2></div>
      {posts[0] && <Link to={`/blog/${posts[0].key}`} className="cr rv"><div className="cr-m"><Media art={CAT_ART[posts[0].cat] || 'chart'} name={`blog-${posts[0].key}`} ratio="16/10" /></div><div><span className="tg">Featured · {posts[0].cat}</span><h3>{posts[0].title}</h3><p>{posts[0].desc}</p><span className="more2">Read article <Arrow /></span></div></Link>}
      <div className="tg3">{posts.slice(1).map((p, i) => (
        <Link className="tile2 rv" to={`/blog/${p.key}`} key={p.key}><Media art={CAT_ART[p.cat] || 'chart'} name={`blog-${p.key}`} ratio="4/3" /><span className="tn">{p.cat}</span><h3>{p.title}</h3><p>{p.desc}</p><span className="go">Read article <Arrow /></span></Link>))}</div></Sec>
    <CTA />
  </>);
}

export function BlogPost() {
  const { key } = useParams();
  const p = posts.find((x) => x.key === key);
  usePageTitle(p && p.title);
  if (!p) return <Navigate to="/404" replace />;
  return (<>
    <CollageHero eyebrow={p.cat} title={p.title} lede={p.desc} art={CAT_ART[p.cat] || 'chart'} name={`blog-${p.key}`} ctas={false} />
    <Sec><div className="art">{p.body.map((t, i) => <p className="rv" key={i}>{t}</p>)}
      <Link className="btn gold" to="/blog">Back to all insights <Arrow /></Link></div></Sec>
    <Sec variant="alt"><SHead eyebrow="Keep reading" title="More from the blog." />
      <div className="tg3">{posts.filter((x) => x.key !== p.key).map((q) => (
        <Link className="tile2 rv" to={`/blog/${q.key}`} key={q.key}><Media art={CAT_ART[q.cat] || 'chart'} name={`blog-${q.key}`} ratio="4/3" /><span className="tn">{q.cat}</span><h3>{q.title}</h3></Link>))}</div></Sec>
    <CTA />
  </>);
}

/* ───────── ABOUT / CAREERS ───────── */
export function About() {
  usePageTitle('About');
  return (<>
    <CollageHero eyebrow="About MASTRVOX" title={'We build brands\npeople remember.'} lede="MASTRVOX is a strategy-led digital growth agency. We bring creative thinking, performance marketing and technology together to make ambitious brands visible, trusted and profitable." art="team" name="about-hero" chip={['1 team', 'strategy to launch']} />
    <Marquee items={['Strategy', 'Creative', 'Performance', 'Video', 'Design', 'Web']} tone="gold" />
    <Sec><Stats items={SVC_STATS} /></Sec>
    <Sec><Showreel name="about-showreel" art="team" caption="Life at MASTRVOX (add public/media/about-showreel.mp4)" /></Sec>
    <Sec variant="alt"><div className="shead hasghost rv"><Ghost>WHO WE ARE</Ghost><span className="eyebrow">Who we are</span><h2>Ideas, creativity and technology working as one.</h2></div>
      <p className="lead2 rv">We help ambitious businesses <em>build stronger brands</em>, reach the right audiences and turn attention into measurable progress.</p>
      <div className="trio"><Media art="team" name="about-1" ratio="4/3" /><Media art="video" name="about-2" ratio="4/3" /><Media art="design" name="about-3" ratio="4/3" /></div></Sec>
    <Sec><div className="shead hasghost rv"><Ghost>OUR STORY</Ghost><span className="eyebrow">Our story</span><h2>How we work, and why.</h2><p>Sample story. Replace with your own founding story and milestones.</p></div>
      <Zig items={[{ t: 'The beginning', d: 'MASTRVOX started with a simple idea: effective digital marketing should be open to every ambitious business, not only the biggest brands.', art: 'social', name: 'story-1' }, { t: 'Building the team', d: 'We brought SEO, paid media, design, video and development under one roof so clients work with one accountable team.', art: 'team', name: 'story-2' }, { t: 'Growing with our clients', d: 'As client brands grew, so did our playbook: more channels, better creative and deeper reporting.', art: 'chart', name: 'story-3' }, { t: 'MASTRVOX today', d: 'Strategy, creativity and technology working together to deliver steady, repeatable growth.', art: 'reel', name: 'story-4', video: true }]} /></Sec>
    <Sec variant="red"><div className="shead hasghost rv"><Ghost>DRIVES US</Ghost><span className="eyebrow">What drives us</span><h2>One purpose. One direction. One promise.</h2></div>
      <div className="psteps">{[['Our mission', 'To give businesses of every size marketing that is data-driven, creative and financially sensible.'], ['Our vision', 'To become a trusted growth partner for brands, known for transparent and measurable work.'], ['Our goal', 'Consistent, compounding growth for every client, not one-time wins.']].map(([t, d], i) => <div className="pstep rv" key={i}><span className="n">{num(i)}</span><h3>{t}</h3><p>{d}</p></div>)}</div></Sec>
    <Sec><SHead eyebrow="Why MASTRVOX" title="Built differently. Focused on your growth." /><Rows items={WHY.map(([t, d]) => ({ t, d }))} /></Sec>
    <CTA />
  </>);
}

export function Careers() {
  usePageTitle('Careers');
  return (<>
    <CollageHero eyebrow="Careers" title={'Do your best work\nwith people who care.'} lede="We are always happy to meet people who like clear thinking, good craft and honest results. Roles below are samples. Replace with your real openings." art="team" phoneArt="social" name="careers-hero" chip={[String(roles.length), 'open roles']} ctas={false} />
    <Marquee items={roles.map((r) => r.role)} tone="red" />
    <Sec><div className="shead hasghost rv"><Ghost>CULTURE</Ghost><span className="eyebrow">Why join us</span><h2>What it is like to work here.</h2></div>
      <div className="trio"><Media art="team" name="culture-1" ratio="4/3" /><Media art="video" name="culture-2" ratio="4/3" /><Media art="social" name="culture-3" ratio="4/3" /></div>
      <Rows items={[{ t: 'Real ownership', d: 'You own your work from idea to result.' }, { t: 'Learning every week', d: 'Work across SEO, ads, video and design, with people who share what they know.' }, { t: 'Honest culture', d: 'Clear feedback, no politics and respect for your time.' }, { t: 'Growth path', d: 'Clear steps from junior to lead, with reviews that mean something.' }, { t: 'Modern tools', d: 'The right tools and software to do the job well.' }, { t: 'Flexible where it makes sense', d: 'Hybrid and remote options for suitable roles.' }]} /></Sec>
    <Sec variant="alt"><SHead eyebrow="Open roles" title="Find your place on the team." />
      <div className="csl">{roles.map((r, i) => (
        <div className="cs rv" key={r.role}><span className="n">{num(i)}</span>
          <div><span className="tg">{r.type}</span><h3>{r.role}</h3><p>{r.loc}</p></div>
          <div className="m"><Link className="btn gold" to="/contact">Apply <Arrow /></Link></div></div>))}</div></Sec>
    <CTA />
  </>);
}

/* ───────── OUR PROJECTS ───────── */
export function Projects() {
  usePageTitle('Our projects');
  return (<>
    <CollageHero eyebrow="Our projects" title={'Businesses we have\nworked with.'} lede="Brands and businesses that trust us with their digital growth. Names below are samples. Replace with your real clients." art="team" name="projects-hero" chip={['24', 'industries served']} ctas={false} />
    <LogoStrip />
    <Sec><H a="Businesses we've" b="worked with" p="Sample client tiles. Add real logos as public/media/client-1.jpg and so on." />
      <div className="tg4">{industries.slice(0, 8).map((i, n) => (<Link key={i.key} to={`/industries/${i.key}`} className="tile2 sc4 rv"><Media pa={n} name={`client-${n + 1}`} ratio="4/5" /><span className="tn">{num(n)}</span><h3>{i.name}</h3></Link>))}</div></Sec>
    <Sec variant="alt"><H a="Our selected" b="work" to="/case-studies" lt="See case studies" /><ReelStrip items={allReels} prefix="reel" cta={null} /></Sec>
    <CTA />
  </>);
}
