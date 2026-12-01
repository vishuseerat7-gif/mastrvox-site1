import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Media } from './blocks.jsx';
import { HeroVisual } from './Hero3D.jsx';
import { Arrow } from './ui.jsx';
import { PACKAGES, PLATFORMS, UGC } from '../reelData.js';

export const Gx = ({ children }) => <em className="gx">{children}</em>;
const two = (i) => String(i + 1).padStart(2, '0');

/* laurel-wreathed stat row */
const Laurel = ({ flip }) => (
  <svg className={`laurel${flip ? ' flip' : ''}`} viewBox="0 0 28 56" aria-hidden="true">
    <path d="M22 54C8 46 3 30 8 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    {[[19, 46, -40], [13, 39, -52], [9, 31, -62], [8, 23, -72], [9, 15, -82], [12, 8, -92]].map(([x, y, r], i) => (
      <ellipse key={i} cx={x} cy={y} rx="3" ry="6.6" transform={`rotate(${r} ${x} ${y})`} fill="currentColor" opacity={0.95 - i * 0.07} />
    ))}
  </svg>
);
export const LaurelStats = ({ items }) => (
  <div className="lstats">
    {items.map(([v, l], i) => (<div className="ls" key={i}><Laurel /><span><b>{v}</b><small>{l}</small></span><Laurel flip /></div>))}
  </div>
);

/* platforms the team works on, text wordmarks only */
export const LogoStrip = ({ label = 'Platforms we work on' }) => (
  <div className="logos">
    <span className="lg-l">{label}</span>
    <div className="lg-m"><div className="lg-t">{[0, 1].map((k) => <div className="lg-s" key={k}>{PLATFORMS.map((p, i) => <b key={i}>{p}</b>)}</div>)}</div></div>
  </div>
);

/* flame style expanding video strip */
export function ReelStrip({ items, prefix = 'reel', cta = '/case-studies' }) {
  const [on, setOn] = useState(0);
  const [hold, setHold] = useState(false);
  const strip = useRef(null);
  const go = useNavigate();
  const n = items.length;
  useEffect(() => {
    if (hold || (typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion:reduce)').matches)) return;
    const t = setInterval(() => setOn((o) => (o + 1) % n), 4600);
    return () => clearInterval(t);
  }, [hold, n]);
  useEffect(() => {
    const el = strip.current; if (!el || el.scrollWidth <= el.clientWidth + 4) return;
    const c = el.children[on]; if (!c) return;
    el.scrollTo({ left: c.offsetLeft - (el.clientWidth - c.offsetWidth) / 2, behavior: 'smooth' });
  }, [on]);
  const it = items[on];
  return (
    <div className="rstrip" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <div className="rs-row" ref={strip}>
        {items.map((x, i) => (
          <button type="button" key={i} className={`rs-c${on === i ? ' on' : ''}`} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={() => (on === i && x.to ? go(x.to) : setOn(i))} aria-label={x.t}>
            <Media pa={i} name={`${prefix}-${i + 1}`} video ratio="auto" className="rs-m" />
            <span className="rs-sh" />
            <span className="rs-n">{two(i)}</span>
            <span className="rs-v">{x.t}</span>
            <span className="rs-b"><b>{x.t}</b><span className="rs-tg">{x.to ? "EXPLORE SERVICE" : "SAMPLE REEL"}</span><i className="rs-go"><Arrow /></i></span>
          </button>
        ))}
      </div>
      <div className="rs-nav">
        <button type="button" aria-label="Previous" onClick={() => setOn((on + n - 1) % n)}>←</button>
        <div className="rs-cap"><b>{it.t}</b><span>{it.line}</span></div>
        <button type="button" aria-label="Next" onClick={() => setOn((on + 1) % n)}>→</button>
      </div>
      <div className="rs-dash">{items.map((_, i) => <button type="button" key={i} className={on === i ? 'on' : ''} aria-label={`Reel ${i + 1}`} onClick={() => setOn(i)} />)}</div>
      {cta && <p className="rs-more"><Link className="btn grad" to={cta}>See more work <Arrow /></Link></p>}
    </div>
  );
}

/* phone wall for UGC, product videos, try-ons, unboxings, ad creatives */
const Ico = {
  heart: <path d="M12 21s-7-4.6-9.3-9A5.2 5.2 0 0 1 12 6.4 5.2 5.2 0 0 1 21.3 12C19 16.4 12 21 12 21z" />,
  chat: <path d="M4 5h16v11H9l-5 4z" />,
  send: <path d="M3 11l18-8-7 18-3-7z" />,
};
export function UgcWall({ prefix = 'ugc' }) {
  return (
    <div className="ugw">
      {UGC.map((u, i) => (
        <div className="ug rv" key={i}>
          <div className="ug-l"><span>{u.label}</span><Arrow /></div>
          <div className="ug-p">
            <Media pa={i} name={`${prefix}-${i + 1}`} video ratio="9/16" className="ug-m">
              <span className="ug-top"><i className="av">M</i><b>{u.handle}</b><em>Follow</em></span>
              <span className="ug-rail">{['heart', 'chat', 'send'].map((k) => <i key={k}><svg viewBox="0 0 24 24">{Ico[k]}</svg>{k === 'heart' && <small>{u.likes}</small>}</i>)}</span>
              <span className="ug-bot"><b>{u.cap}</b><small>♪ original audio · sample</small><span className="ug-bar"><i style={{ animationDelay: `${i * 0.6}s` }} /></span></span>
            </Media>
          </div>
        </div>
      ))}
    </div>
  );
}

/* three package columns */
export function Packages() {
  return (
    <div className="pks">
      {PACKAGES.map((p, i) => (
        <article className={`pk rv${p.hot ? ' hot' : ''}`} key={i}>
          {p.hot && <span className="pk-badge">MOST POPULAR</span>}
          <span className="pk-n">{two(i)}</span>
          <h3>{p.t}</h3>
          <p className="pk-d">{p.d}</p>
          <p className="pk-q">Your quote within 24h</p>
          <ul>{p.pts.map((x, k) => <li key={k}>{x}</li>)}</ul>
          <small className="pk-f">{p.foot}</small>
          <Link className={`btn ${p.hot ? 'grad' : 'out'}`} to="/contact">Brief us <i className="dot" /></Link>
        </article>
      ))}
    </div>
  );
}

/* big player frame */
export function Showreel({ name, art = 'video', caption, ratio = '21/9' }) {
  return (
    <div className="sr rv">
      <Media art={art} name={name} video ratio={ratio} className="sr-m">
        <span className="sr-tags"><b>SHOWREEL</b><span>00:42</span></span>
        <span className="sr-ctl"><i className="sr-pl"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg></i><span className="sr-bar"><i /></span><small>00:16 / 00:42</small></span>
        {caption && <span className="sr-cap">{caption}</span>}
      </Media>
    </div>
  );
}

/* service picker: big preview with numbered tabs (flame "services" block) */
export function ServiceShowcase({ items, arts }) {
  const [on, setOn] = useState(0);
  const s = items[on];
  return (
    <div className="ssh">
      <div className="ssh-l">
        <Media art={arts[s.key][0]} name={`service-${s.key}`} video ratio="16/11" className="ssh-m" key={s.key}>
          <span className="ssh-n">{two(on)}</span>
          <span className="ssh-b"><b>{s.name}</b><small>{s.lede}</small><Link className="btn grad" to={`/services/${s.key}`}>Explore service <Arrow /></Link></span>
        </Media>
      </div>
      <ul className="ssh-r">
        {items.map((x, i) => (
          <li key={x.key} className={on === i ? 'on' : ''}>
            <button type="button" onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={() => setOn(i)}><span>{two(i)}</span><b>{x.name}</b><Arrow /></button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* hero: full-bleed media right, text left, laurel stats */
const DEF_STATS = [['120+', 'projects (sample)'], ['48+', 'clients (sample)'], ['3x', 'avg. return (sample)'], ['24', 'industries']];
export function CollageHero({ eyebrow, title, lede, art = 'serp', name, video = false, chip, pa, ctas = true, stats = DEF_STATS }) {
  const lines = String(title).split('\n');
  let head;
  if (lines.length > 1) head = <>{lines.slice(0, -1).map((l, i) => <React.Fragment key={i}>{l}<br /></React.Fragment>)}<Gx>{lines[lines.length - 1]}</Gx></>;
  else { const w = lines[0].split(' '); head = w.length > 2 ? <>{w.slice(0, -2).join(' ')} <Gx>{w.slice(-2).join(' ')}</Gx></> : <Gx>{lines[0]}</Gx>; }
  const seed = pa !== undefined ? pa : String(art).length;
  const L = ['split', 'flip', 'wide'][[...String(name || '')].reduce((h, c) => h + c.charCodeAt(0), 0) % 3];
  return (
    <section className={`phero chero fh fh-${L}`}>
      <div className="wrap fh-grid">
        <div className="cht">
          <span className="eyebrow">{eyebrow}</span>
          <h1>{head}</h1>
          {stats && <LaurelStats items={stats} />}
          <p>{lede}</p>
          <div className="phc"><Link className="btn" to="/contact">Brief us <Arrow /></Link>{ctas && <Link className="btn line" to="/services">See all services</Link>}</div>
        </div>
        <div className="fh-m"><HeroVisual name={name} pa={seed} />{chip && <span className="chm-chip fh-chip"><b>{chip[0]}</b><small>{chip[1]}</small></span>}</div>
      </div>
    </section>
  );
}

/* big rounded promo panel with checklist + phone wall */
const PROMO = [['Real creators, real feel', 'Authentic UGC that looks native in every feed'], ['Ready in days', 'From brief to ready-to-post, fast turnarounds'], ['Cinematic when it counts', 'Product shots and motion without a studio booking'], ['One idea, more ways to sell', 'Product videos, try-ons, unboxings and ad cuts'], ['Clear direction built in', 'Pick a format. The creative plan comes with it']];
export function Promo() {
  return (
    <div className="promo rv">
      <div className="pr-top">
        <div className="pr-l">
          <span className="pr-logo">MASTRVOX<i>STUDIO</i></span>
          <h3>Scroll-stopping content, <Gx>small-business budget</Gx></h3>
          <p>One brief becomes a full set of ready-to-post videos and ad creatives for your business.</p>
          <Link className="btn grad" to="/contact">Open studio <Arrow /></Link>
        </div>
        <ul className="pr-r">{PROMO.map(([t, d], i) => (<li key={i}><i className="pr-ck" /><span><b>{t}</b><small>{d}</small></span></li>))}</ul>
      </div>
      <UgcWall prefix="promo" />
    </div>
  );
}

/* two promo tiles */
export function Duo() {
  return (
    <div className="duo">
      <article className="du rv"><span className="du-k">WEBSITES &amp; APPS</span><h3>Digital <Gx>products</Gx></h3><p>Fast websites, interactive experiences and AI solutions.</p><Link className="more2" to="/services/web">Explore web <Arrow /></Link><i className="du-g">&lt;/&gt;</i></article>
      <article className="du alt rv"><span className="du-k">CREATORS × BRANDS</span><h3>Creator <Gx>network</Gx></h3><p>Influencers and UGC creators matched to your brand and budget.</p><Link className="more2" to="/services/influencer">Explore creators <Arrow /></Link><div className="du-m"><Media pa={1} name="creator-network" ratio="auto" /></div></article>
    </div>
  );
}

/* "how we make it" story cards */
export function Stories({ items }) {
  const ref = useRef(null);
  const by = (d) => ref.current && ref.current.scrollBy({ left: d * 320, behavior: 'smooth' });
  return (
    <div className="fstw">
      <div className="fstl" ref={ref}>
        {items.map((x, i) => (
          <Link to="/case-studies" className="fst" key={i}>
            <Media pa={i + 2} name={`story-${i + 1}`} ratio="4/5" />
            <h3>{x.t}</h3><p>{x.line}</p><span className="vp">VIEW POST <Arrow /></span>
          </Link>
        ))}
      </div>
      <div className="rbtn"><button type="button" aria-label="Previous" onClick={() => by(-1)}>←</button><button type="button" aria-label="Next" onClick={() => by(1)}>→</button></div>
    </div>
  );
}

/* viralstan-style 3D poster carousel */
const WORDS = [['DESIGN', 'Beyond limits'], ['DANGER', 'Stop the scroll'], ['DESIGNER', 'Think like one'], ['IGNORE', 'Can’t ignore this'], ['GLOW', 'Product launch'], ['BRAND', 'New feed'], ['CREATIVE', 'Ideas that sell'], ['IMPACT', 'Bold and clear'], ['LAUNCH', 'Day one']];
export function Coverflow({ prefix = 'poster' }) {
  const n = WORDS.length;
  const [on, setOn] = useState(3);
  const [hold, setHold] = useState(false);
  const sx = useRef(null);
  useEffect(() => {
    if (hold || (typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion:reduce)').matches)) return;
    const t = setInterval(() => setOn((o) => (o + 1) % n), 3200);
    return () => clearInterval(t);
  }, [hold, n]);
  const off = (i) => { let d = i - on; if (d > n / 2) d -= n; if (d < -n / 2) d += n; return d; };
  return (
    <div className="cfw" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}
      onTouchStart={(e) => { sx.current = e.touches[0].clientX; }} onTouchEnd={(e) => { if (sx.current == null) return; const dx = e.changedTouches[0].clientX - sx.current; if (Math.abs(dx) > 40) setOn((o) => (o + (dx < 0 ? 1 : n - 1)) % n); sx.current = null; }}>
      <div className="cf-stage">
        {WORDS.map(([w, sub], i) => {
          const d = off(i); const a = Math.abs(d);
          return (
            <button type="button" key={i} className={`cf-c${d === 0 ? ' on' : ''}`} style={{ '--d': d, '--a': a, zIndex: 20 - a, opacity: a > 3 ? 0 : 1 - a * 0.14, pointerEvents: a > 3 ? 'none' : 'auto' }} onClick={() => setOn(i)} aria-label={w}>
              <Media pa={i} name={`${prefix}-${i + 1}`} ratio="4/5" className="cf-m" fb={<span className="cf-t"><b>{w}</b><small>{sub}</small></span>} />
              <i className="cf-lg">M</i>
            </button>
          );
        })}
      </div>
      <div className="rs-nav cf-nav"><button type="button" aria-label="Previous" onClick={() => setOn((on + n - 1) % n)}>←</button><button type="button" aria-label="Next" onClick={() => setOn((on + 1) % n)}>→</button></div>
    </div>
  );
}
