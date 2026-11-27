import React, { useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { PageHero, Sec, SHead, Rows, Chips, Accordion, CTA, Arrow, usePageTitle } from '../components/ui.jsx';
import { Media, Ghost } from '../components/blocks.jsx';
import { CollageHero, Gx } from '../components/flame.jsx';
import { services, allServices, svcByKey, industries, caseStudies, posts, roles, WHY } from '../data.js';

/* ───────── SERVICES ───────── */
export function ServicesIndex() {
  usePageTitle('Services');
  return (<>
    <PageHero eyebrow="Services" title={'Nine services.\nOne growth system.'} lede="Search, social, paid, video, design and web, planned together so every channel supports the others." ctas={false} />
    <Sec><SHead eyebrow="What we do" title="Pick one, or let us run the whole system." />
      <Rows items={services.map((s) => ({ t: s.name, d: s.lede, to: `/services/${s.key}` }))} /></Sec>
    <Sec variant="alt"><SHead eyebrow="Why MASTRVOX" title="Built differently. Focused on your growth." /><Rows items={WHY.map(([t, d]) => ({ t, d }))} /></Sec>
    <CTA />
  </>);
}

export function ServicePage() {
  const { key } = useParams();
  const s = svcByKey[key];
  usePageTitle(s && s.name);
  if (!s) return <Navigate to="/404" replace />;
  const inds = industries.filter((i) => i.svc.includes(s.key)).slice(0, 12);
  return (<>
    <PageHero eyebrow={s.tag.toUpperCase()} title={s.h1} lede={s.lede} />
    <Sec><SHead eyebrow="What we do" title="One connected system, not scattered tasks." /><Rows items={s.pillars.map((p) => ({ t: p.t, d: p.d }))} /></Sec>
    <Sec variant="alt"><SHead eyebrow="Why MASTRVOX" title={`Six reasons to choose us for ${s.name.toLowerCase()}.`} /><Rows items={WHY.map(([t, d]) => ({ t, d }))} /></Sec>
    <Sec><SHead eyebrow="Tools" title="The tools behind every result." text="Platforms we use to plan, run and report on every project." /><Chips items={s.tools} /></Sec>
    <Sec variant="red"><SHead eyebrow="Our process" title={`How a ${s.name.toLowerCase()} project runs, step by step.`} /><Rows variant="rws inv" items={s.steps.map((p) => ({ t: p.t, d: p.d }))} /></Sec>
    <Sec><SHead eyebrow="Industries" title={`${s.name} for the industries we know best.`} /><Chips items={inds.map((i) => ({ t: i.name, to: `/industries/${i.key}` }))} /></Sec>
    <Sec variant="alt"><div className="fq2"><SHead eyebrow="FAQ" title={`${s.name}, answered simply.`} /><Accordion items={s.faq} /></div></Sec>
    <CTA />
  </>);
}

/* ───────── INDUSTRIES ───────── */
export function IndustriesIndex() {
  usePageTitle('Industries');
  return (<>
    <PageHero eyebrow="Industries" title={'Growth built for\nevery industry.'} lede="Marketing and technology solutions shaped around your market, your customers and your business goals." ctas={false} />
    <Sec><SHead eyebrow="Who we work with" title="Twenty-four industries, one way of working." />
      <div className="indl">{industries.map((i, n) => (
        <Link key={i.key} to={`/industries/${i.key}`} className="il rv"><span className="n">{String(n + 1).padStart(2, '0')}</span><h3>{i.name}</h3><p>{i.line}</p></Link>))}</div></Sec>
    <CTA />
  </>);
}

export function IndustryPage() {
  const { key } = useParams();
  const ind = industries.find((i) => i.key === key);
  usePageTitle(ind && `${ind.name} marketing`);
  if (!ind) return <Navigate to="/404" replace />;
  const lead = ind.svc.map((k) => svcByKey[k]);
  const related = industries.filter((i) => i.key !== ind.key && i.svc.some((k) => ind.svc.includes(k))).slice(0, 6);
  const n = ind.name.toLowerCase();
  const faq = [
    { q: `What does marketing for ${n} usually cost?`, a: 'It depends on your goals, market and the channels we use. After a short call we suggest a realistic starting plan and budget, with the results to expect.' },
    { q: `Have you worked with ${n} before?`, a: 'We bring a proven playbook across industries and tailor it to yours. Examples and numbers on this site are samples; ask us for relevant references on the call.' },
    { q: 'How soon will we see results?', a: 'Paid campaigns can show early signals within weeks. SEO and brand work compound over three to six months. We agree clear milestones up front.' },
  ];
  return (<>
    <PageHero eyebrow="Industry" title={`${ind.name}\nmarketing that works.`} lede={ind.line} />
    <Sec><SHead eyebrow="The picture" title="What we see in this industry." />
      <Rows items={[{ t: 'The challenge', d: ind.challenge }, { t: 'What winning looks like', d: ind.win }]} /></Sec>
    <Sec variant="red"><SHead eyebrow="How we help" title={`Where we start for ${n}.`} />
      <Rows variant="rws inv" items={lead.map((s) => ({ t: s.name, d: s.pillars[0].d, to: `/services/${s.key}` }))} /></Sec>
    <Sec><SHead eyebrow="Our approach" title="A simple four-step plan." />
      <Rows items={[{ t: 'Audit', d: 'We review your market, competitors, tracking and current results.' }, { t: 'Plan', d: 'A focused plan with clear priorities, budget and targets.' }, { t: 'Execute', d: 'Campaigns, content and site work go live in tested steps.' }, { t: 'Report and refine', d: 'Plain-language reporting and weekly improvements.' }]} /></Sec>
    <Sec variant="alt"><SHead eyebrow="Related" title="Other industries we serve." /><Chips items={related.map((i) => ({ t: i.name, to: `/industries/${i.key}` }))} /></Sec>
    <Sec><div className="fq2"><SHead eyebrow="FAQ" title={`${ind.name}, answered simply.`} /><Accordion items={faq} /></div></Sec>
    <CTA />
  </>);
}

/* ───────── CASE STUDIES ───────── */
export function CaseIndex() {
  usePageTitle('Case studies');
  return (<>
    <PageHero eyebrow="Case studies" title={'Work that turned attention\ninto results.'} lede="A look at the kind of work we do. Figures and names below are samples. Replace them with your real projects." ctas={false} />
    <Sec><SHead eyebrow="Selected work" title="Six projects, six industries." text="Sample figures. Replace with your own." />
      <div className="csl">{caseStudies.map((c, i) => (
        <Link to={`/case-studies/${c.key}`} className="cs rv" key={c.key}>
          <span className="n">{String(i + 1).padStart(2, '0')}</span>
          <div><span className="tg">{c.cat}</span><h3>{c.title}</h3><p>{c.line}</p></div>
          <div className="m"><b>{c.metric}</b><small>{c.label}</small></div>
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
  return (<>
    <PageHero eyebrow={`Case study · ${c.cat}`} title={c.title} lede={c.line} ctas={false}>
      <div className="phc"><span className="bigm"><b>{c.metric}</b><small>{c.label}</small></span></div>
    </PageHero>
    <Sec><SHead eyebrow="The challenge" title="Where we started." text={c.challenge} /></Sec>
    <Sec variant="red"><SHead eyebrow="Our approach" title="What we did." /><Rows variant="rws inv" items={c.approach.map((a, i) => ({ t: `Step ${i + 1}`, d: a }))} /></Sec>
    <Sec><SHead eyebrow="Results" title="What it delivered." text="Sample results. Replace with your real numbers." /><Rows items={c.results.map((r, i) => ({ t: `Result ${i + 1}`, d: r }))} /></Sec>
    <Sec variant="alt"><SHead eyebrow="Services used" title="The mix behind this result." />
      <Chips items={c.svc.map((k) => ({ t: svcByKey[k].name, to: `/services/${k}` }))} />
      <p className="nextcs rv"><Link className="btn gold" to={`/case-studies/${next.key}`}>Next: {next.title} <Arrow /></Link></p></Sec>
    <CTA />
  </>);
}

/* ───────── BLOG ───────── */
export function BlogIndex() {
  usePageTitle('Insights');
  return (<>
    <PageHero eyebrow="Insights" title={'Ideas built for\nwhat’s next.'} lede="Practical marketing, creative and growth notes for ambitious brands. Sample articles. Replace with your own." ctas={false} />
    <Sec><div className="blog">{posts.map((p) => (
      <Link className="post rv" to={`/blog/${p.key}`} key={p.key}><span className="tag">{p.cat}</span><h3>{p.title}</h3><p>{p.desc}</p><span className="rd">Read article <Arrow /></span></Link>))}</div></Sec>
    <CTA />
  </>);
}

export function BlogPost() {
  const { key } = useParams();
  const p = posts.find((x) => x.key === key);
  usePageTitle(p && p.title);
  if (!p) return <Navigate to="/404" replace />;
  return (<>
    <PageHero eyebrow={p.cat} title={p.title} lede={p.desc} ctas={false} />
    <Sec><div className="art">{p.body.map((t, i) => <p className="rv" key={i}>{t}</p>)}
      <Link className="btn gold" to="/blog">Back to all insights <Arrow /></Link></div></Sec>
    <CTA />
  </>);
}

/* ───────── ABOUT / CAREERS / CONTACT / SITEMAP ───────── */
export function About() {
  usePageTitle('About');
  return (<>
    <PageHero eyebrow="About MASTRVOX" title={'We build brands\npeople remember.'} lede="MASTRVOX is a strategy-led digital growth agency. We bring creative thinking, performance marketing and technology together to make ambitious brands visible, trusted and profitable." />
    <Sec><SHead eyebrow="Who we are" title="Ideas, creativity and technology working as one." text="We help ambitious businesses build stronger brands, reach the right audiences and turn attention into measurable progress." />
      <Rows items={[{ t: 'Strategy with clarity', d: 'Plans built on your goals and your numbers.' }, { t: 'Creative that connects', d: 'Content and design that feel like your brand.' }, { t: 'Growth you can measure', d: 'Reports you can read and results you can trace.' }]} /></Sec>
    <Sec variant="alt"><SHead eyebrow="Our story" title="How we work, and why." text="Sample story. Replace with your own founding story and milestones." />
      <Rows items={[{ t: 'The beginning', d: 'MASTRVOX started with a simple idea: effective digital marketing should be open to every ambitious business, not only the biggest brands.' }, { t: 'Building the team', d: 'We brought SEO, paid media, design, video and development under one roof so clients work with one accountable team.' }, { t: 'Growing with our clients', d: 'As client brands grew, so did our playbook: more channels, better creative and deeper reporting.' }, { t: 'MASTRVOX today', d: 'Strategy, creativity and technology working together to deliver steady, repeatable growth.' }]} /></Sec>
    <Sec variant="red"><SHead eyebrow="What drives us" title="One purpose. One direction. One promise." />
      <Rows variant="rws inv" items={[{ t: 'Our mission', d: 'To give businesses of every size marketing that is data-driven, creative and financially sensible.' }, { t: 'Our vision', d: 'To become a trusted growth partner for brands, known for transparent and measurable work.' }, { t: 'Our goal', d: 'Consistent, compounding growth for every client, not one-time wins.' }]} /></Sec>
    <Sec><SHead eyebrow="Why MASTRVOX" title="Built differently. Focused on your growth." /><Rows items={WHY.map(([t, d]) => ({ t, d }))} /></Sec>
    <Sec variant="alt"><SHead eyebrow="Where we work" title="Clients near and far." text="Add your city and the regions you serve here." />
      <Chips items={['Your city', 'Nearby cities', 'Across India', 'USA', 'UK', 'Canada', 'Australia']} /></Sec>
    <CTA />
  </>);
}

export function Careers() {
  usePageTitle('Careers');
  return (<>
    <PageHero eyebrow="Careers" title={'Do your best work\nwith people who care.'} lede="We are always happy to meet people who like clear thinking, good craft and honest results. Roles below are samples. Replace with your real openings." ctas={false} />
    <Sec><SHead eyebrow="Why join us" title="What it is like to work here." />
      <Rows items={[{ t: 'Real ownership', d: 'You own your work from idea to result.' }, { t: 'Learning every week', d: 'Work across SEO, ads, video and design, with people who share what they know.' }, { t: 'Honest culture', d: 'Clear feedback, no politics and respect for your time.' }, { t: 'Growth path', d: 'Clear steps from junior to lead, with reviews that mean something.' }, { t: 'Modern tools', d: 'The right tools and software to do the job well.' }, { t: 'Flexible where it makes sense', d: 'Hybrid and remote options for suitable roles.' }]} /></Sec>
    <Sec variant="alt"><SHead eyebrow="Open roles" title="Find your place on the team." />
      <div className="csl">{roles.map((r, i) => (
        <div className="cs rv" key={r.role}><span className="n">{String(i + 1).padStart(2, '0')}</span>
          <div><span className="tg">{r.type}</span><h3>{r.role}</h3><p>{r.loc}</p></div>
          <div className="m"><Link className="btn gold" to="/contact">Apply <Arrow /></Link></div></div>))}</div></Sec>
    <CTA />
  </>);
}

const H2 = ({ a, b }) => (<div className="shead rv"><h2>{a} <Gx>{b}</Gx></h2></div>);
export function Contact() {
  usePageTitle('Contact');
  const [sent, setSent] = useState(false);
  const toForm = () => { const el = document.getElementById('brief'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  const ways = [
    ['01 / LET’S MEET', 'REQUEST A CALL', 'Talk through your idea with our team', toForm],
    ['02 / LET’S CHAT', 'WHATSAPP', 'A direct line to MASTRVOX (add your number)', null],
    ['03 / SAY HELLO', 'EMAIL US', 'Add your email address', null],
  ];
  return (<>
    <CollageHero eyebrow="Contact" title={'Let’s talk about\nyour growth.'} lede="Free 30-minute strategy call. Honest review of your current marketing. A clear plan, with no pressure." art="team" pa={1} name="contact-hero" ctas={false} stats={false} />
    <Sec><div className="shead hasghost rv"><Ghost>CONTACT</Ghost><span className="eyebrow">Get in touch</span><h2>Let’s work <Gx>together</Gx></h2><p>Tell us what’s next for your brand. We’ll bring the growth plan to life.</p></div>
      <div className="ways">{ways.map(([k, t, d, fn], i) => {
        const inner = (<><span className="wk">{k}</span><span className="wt">{t}<i><Arrow /></i></span><span className="wd">{d}</span></>);
        return fn ? <button type="button" className="way rv" key={i} onClick={fn}>{inner}</button> : <div className="way rv ph" key={i}>{inner}</div>;
      })}</div></Sec>
    <section className="psec formsec brief" id="brief"><div className="wrap">
      <div className="bgrid">
        <aside className="baside rv">
          <Media pa={3} name="contact-showreel" video ratio="9/16" className="bshow"><span className="ug-top"><i className="av">M</i><b>MASTRVOX showreel</b></span></Media>
          <p>Add public/media/contact-showreel.mp4 to play your showreel here.</p>
        </aside>
        <div className="bform">
          <h2>Brief <Gx>us</Gx></h2>
          <form className="cform2 cf-page" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            <label><span>Your name</span><input required autoComplete="name" placeholder="Your name" /></label>
            <label><span>Phone or email</span><input required autoComplete="email" placeholder="Phone or email" /></label>
            <label><span>Business name</span><input autoComplete="organization" placeholder="Business name" /></label>
            <label><span>Monthly budget</span><select><option>Under 25,000</option><option>25,000 to 75,000</option><option>75,000 to 2,00,000</option><option>2,00,000 and above</option><option>Not sure yet</option></select></label>
            <label className="full"><span>What do you need?</span><select>{services.map((s) => <option key={s.key}>{s.name}</option>)}<option>Not sure yet</option></select></label>
            <label className="full"><span>Tell us about your goals</span><textarea rows="4" placeholder="Project information" /></label>
            <label className="full cons"><input type="checkbox" required /><span>I agree to be contacted about my enquiry.</span></label>
            <button className="btn gold" type="submit">{sent ? 'Demo form: not connected yet' : <>Book a Free Strategy Call <Arrow /></>}</button>
          </form>
        </div>
      </div>
    </div></section>
    <Sec><H2 a="What happens" b="next" /><Rows items={[{ t: 'We reply fast', d: 'Within one working day.' }, { t: 'Free strategy call', d: '30 minutes on your goals and numbers.' }, { t: 'A clear plan', d: 'Priorities, budget and timeline, no pressure.' }]} /></Sec>
  </>);
}

export function Sitemap() {
  usePageTitle('Sitemap');
  const L = ({ to, children }) => <li><Link to={to}>{children}</Link></li>;
  return (<>
    <PageHero eyebrow="Sitemap" title={'Everything on\none page.'} lede="Find any page on the MASTRVOX website." ctas={false} />
    <Sec><div className="smg">
      <div><h3>Main</h3><ul><L to="/">Home</L><L to="/about">About</L><L to="/services">Services</L><L to="/industries">Industries</L><L to="/case-studies">Case studies</L><L to="/blog">Insights</L><L to="/careers">Careers</L><L to="/contact">Contact</L></ul></div>
      <div><h3>Services</h3><ul>{allServices.map((s) => <L key={s.key} to={`/services/${s.key}`}>{s.name}</L>)}</ul></div>
      <div><h3>Industries</h3><ul>{industries.map((s) => <L key={s.key} to={`/industries/${s.key}`}>{s.name}</L>)}</ul></div>
      <div><h3>Case studies</h3><ul>{caseStudies.map((s) => <L key={s.key} to={`/case-studies/${s.key}`}>{s.title}</L>)}</ul>
        <h3 style={{ marginTop: 26 }}>Insights</h3><ul>{posts.map((s) => <L key={s.key} to={`/blog/${s.key}`}>{s.title}</L>)}</ul>
        <h3 style={{ marginTop: 26 }}>Legal</h3><ul><L to="/privacy">Privacy policy</L><L to="/terms">Terms and conditions</L><L to="/cookies">Cookie policy</L><L to="/disclaimer">Disclaimer</L></ul></div>
    </div></Sec>
  </>);
}

/* ───────── LEGAL + 404 ───────── */
const LEGAL = {
  privacy: ['Privacy policy', [['What we collect', 'When you contact us we collect the details you give us, such as your name, email, phone number, business name and message. We also collect basic usage data, such as pages visited, through analytics tools.'], ['How we use it', 'We use your details to reply to your enquiry, provide our services, improve our website and send updates you have asked for. We do not sell your personal information.'], ['Sharing', 'We share data only with service providers who help us run our business, such as hosting, analytics and email tools, and when the law requires it.'], ['Your choices', 'You can ask us to access, correct or delete your information at any time by contacting us at [your email].'], ['Retention and security', 'We keep information only as long as we need it and use reasonable measures to protect it.'], ['Contact', '[Company name, address and email].']]],
  terms: ['Terms and conditions', [['Using this website', 'By using this website you agree to these terms. If you do not agree, please do not use the site.'], ['Our services', 'Services are provided under a separate written proposal or agreement. Information on this website is general and may change without notice.'], ['Intellectual property', 'All content on this website belongs to [Company name] or its licensors. You may not copy or reuse it without permission.'], ['Payments', 'Fees, payment schedules and ad budgets are set out in each agreement. Ad spend is paid directly to the platforms unless agreed otherwise.'], ['Liability', 'We work to deliver strong results but cannot guarantee specific rankings, sales or outcomes, as these depend on factors outside our control.'], ['Governing law', 'These terms are governed by the laws of [your country or state].']]],
  cookies: ['Cookie policy', [['What cookies are', 'Cookies are small files stored on your device that help a website work and help us understand how it is used.'], ['How we use them', 'We use essential cookies to run the site, and analytics and marketing cookies to measure performance and show relevant ads, where you allow it.'], ['Managing cookies', 'You can change your browser settings to block or delete cookies. Some features may stop working if you do.'], ['Contact', 'Questions about cookies? Write to [your email].']]],
  disclaimer: ['Disclaimer', [['General information', 'Content on this website is for general information only and is not professional, legal or financial advice.'], ['Results', 'Examples, case studies and figures are illustrative. Results vary by business, market and budget.'], ['Third-party links', 'This site may link to other websites. We are not responsible for their content or practices.'], ['Changes', 'We may update this website and disclaimer at any time without notice.']]],
};
export const Legal = ({ k }) => {
  const [title, secs] = LEGAL[k];
  usePageTitle(title);
  return (<>
    <PageHero eyebrow="Legal" title={title} lede="Template text. Have it reviewed by a legal professional and add your company details before publishing." ctas={false} />
    <Sec><div className="art">{secs.map(([a, b]) => <React.Fragment key={a}><h3 className="rv">{a}</h3><p className="rv">{b}</p></React.Fragment>)}</div></Sec>
  </>);
};

export function NotFound() {
  usePageTitle('Page not found');
  return (<>
    <PageHero eyebrow="404" title={'This page took\na wrong turn.'} lede="The page you are looking for does not exist. Try one of the links below." ctas={false} />
    <Sec><Chips items={[{ t: 'Home', to: '/' }, { t: 'Services', to: '/services' }, { t: 'Industries', to: '/industries' }, { t: 'Case studies', to: '/case-studies' }, { t: 'Contact', to: '/contact' }]} /></Sec>
  </>);
}
