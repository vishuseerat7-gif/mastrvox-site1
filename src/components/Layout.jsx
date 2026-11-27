import React, { useEffect, useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { services } from '../data.js';
import { NAV } from '../nav.js';

const A = (f) => `${import.meta.env.BASE_URL}assets/${f}`;
const META = {
  body: { l: 5.827, t: 4.603, w: 83.805, h: 70.676 },
  head: { l: 15.938, t: 3.415, w: 25.536, h: 42.242 },
  f1: { l: 72.065, t: 16.63, w: 23.051, h: 26.8 },
  f2: { l: 70.608, t: 33.333, w: 25.021, h: 18.708 },
  f3: { l: 69.152, t: 47.068, w: 20.223, h: 12.621 },
};
const pos = (m) => ({ left: m.l + '%', top: m.t + '%', width: m.w + '%', height: m.h + '%' });

const ARRUP = <svg className="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M8 7h9v9" /></svg>;
const CHEV = <svg className="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>;

function Header() {
  const { pathname } = useLocation();
  const nav = useNavigate();
  const [open, setOpen] = useState(false);
  const [sc, setSc] = useState(false);
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const onS = () => setSc(window.scrollY > 6);
    onS(); addEventListener('scroll', onS, { passive: true });
    return () => removeEventListener('scroll', onS);
  }, []);
  const goReels = (e) => { e.preventDefault(); try { sessionStorage.setItem('mx-scroll', 'reels'); } catch (_) {} nav('/'); };
  return (
    <header id="hdr" className={sc ? 'sc' : ''}>
      <div className="bar">
        <Link className="brandrow" to="/" aria-label="MASTRVOX home">
          <span className="tile" aria-hidden="true">
            <span className="ml">
              {['body', 'head', 'f1', 'f2', 'f3'].map((k) => (
                <span key={k} className="l" style={pos(META[k])}><img alt="" src={A(k + '.webp')} /></span>
              ))}
            </span>
          </span>
          <img id="hword" alt="MASTRVOX" src={A('word.webp')} />
        </Link>
        <ul className="menu" id="menu">
          {NAV.map((n) => n.reels ? (
            <li key={n.label}><a href="#/" onClick={goReels}>{n.label}<i className="nw">{n.badge}</i></a></li>
          ) : (
            <li key={n.label} className="hasdd">
              <Link to={n.to} className={pathname.startsWith(n.to) ? 'on' : ''}>{n.label}{CHEV}</Link>
              <div className="dd"><div className={`ddi c${n.cols}`}>
                <span className="ddh">{n.head}</span>
                {n.items.map((i) => <Link key={i.to} to={i.to}>{i.t}</Link>)}
                {n.all && <Link className="dda" to={n.to}>{n.all} →</Link>}
              </div></div>
            </li>
          ))}
        </ul>
        <Link className="hcta" to="/contact">Book Audit {ARRUP}</Link>
        <button className="burger" id="burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(!open)}><i /></button>
      </div>
      <div className={`mmenu${open ? ' open' : ''}`} id="mmenu">
        <Link to="/">Home</Link><Link to="/about">About</Link><Link to="/services">Services</Link>
        <a href="#/" onClick={goReels}>Viral Reels</a>
        <Link to="/industries">Industries</Link><Link to="/case-studies">Case Studies</Link><Link to="/blog">Insights</Link><Link to="/careers">Careers</Link><Link to="/contact">Contact</Link>
        <Link to="/contact" style={{ marginTop: 4, background: '#f7c948', color: '#3a0000', fontWeight: 800, textAlign: 'center', textTransform: 'uppercase', letterSpacing: '.06em' }}>Book Growth Audit</Link>
      </div>
    </header>
  );
}

const Soc = ({ label, children }) => (
  <a href="#/" aria-label={label} onClick={(e) => e.preventDefault()}>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{children}</svg>
  </a>
);

function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="fg">
          <div className="fb">
            <Link className="brand" to="/"><img id="footword" alt="MASTRVOX" src={A('word.webp')} /></Link>
            <p className="t">A digital marketing agency helping brands grow with strategy, creativity and performance.</p>
            <div className="soc">
              <Soc label="Instagram"><rect x="4" y="4" width="16" height="16" rx="5" /><circle cx="12" cy="12" r="3.6" /><circle cx="17" cy="7" r=".8" fill="currentColor" /></Soc>
              <Soc label="YouTube"><rect x="3" y="6" width="18" height="12" rx="4" /><path d="M10.5 9.5v5l4.5-2.5z" fill="currentColor" /></Soc>
              <Soc label="LinkedIn"><rect x="4" y="4" width="16" height="16" rx="3" /><path d="M8 11v5M8 8v.1M12 16v-5M12 13c0-3 4-3 4 0v3" /></Soc>
              <Soc label="X"><path d="M5 5l14 14M19 5L5 19" /></Soc>
              <Soc label="Facebook"><path d="M14 8h2V5h-2.5C11 5 10 6.5 10 8.5V11H8v3h2v5h3v-5h2.2l.5-3H13V8.8c0-.5.3-.8 1-.8z" /></Soc>
            </div>
          </div>
          <div><h4>Services</h4><ul>{services.map((s) => <li key={s.key}><Link className="fl" to={`/services/${s.key}`}>{s.name}</Link></li>)}</ul></div>
          <div><h4>Company</h4><ul>
            <li><Link className="fl" to="/about">About</Link></li>
            <li><Link className="fl" to="/case-studies">Case studies</Link></li>
            <li><Link className="fl" to="/industries">Industries</Link></li>
            <li><Link className="fl" to="/blog">Insights</Link></li>
            <li><Link className="fl" to="/careers">Careers</Link></li>
            <li><Link className="fl" to="/sitemap">Sitemap</Link></li>
          </ul></div>
          <div><h4>Get in touch</h4><ul>
            <li><Link className="fl" to="/contact">Book a strategy call</Link></li>
            <li className="ph">Email: add your email</li><li className="ph">Phone: add your number</li><li className="ph">Location: add your city</li>
          </ul></div>
        </div>
        <div className="c"><span>&copy; 2026 MASTRVOX. All rights reserved.</span><span><Link className="fl" to="/privacy">Privacy</Link> &nbsp;·&nbsp; <Link className="fl" to="/terms">Terms</Link></span></div>
      </div>
      <div className="legal"><Link to="/privacy">Privacy policy</Link><Link to="/terms">Terms</Link><Link to="/cookies">Cookies</Link><Link to="/disclaimer">Disclaimer</Link></div>
    </footer>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  useEffect(() => {
    const els = [...document.querySelectorAll('.rv')];
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [pathname]);
  return (
    <div className="shell">
      <Header />
      <main><Outlet /></main>
      <Footer />
      <Link className="fcontact" to="/contact"><i />Contact us<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M8 7h9v9" /></svg></Link>
    </div>
  );
}
