import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const BASE = import.meta.env.BASE_URL + 'media/';
const PV = ['pv-01', 'pv-02', 'pv-03', 'cg-01', 'cg-02', 'cg-03', 'cg-04'];
const hash = (s) => { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; };
const Arrow = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>);

function XM({ name, className = '', children }) {
  const pool = PV[hash(name || 'x') % PV.length];
  const [n, setN] = useState(name);
  useEffect(() => setN(name), [name]);
  return (
    <div className={`xm ${className}`}>
      <video key={n} src={`${BASE}${n}.mp4`} autoPlay muted loop playsInline preload="metadata" onError={() => n !== pool && setN(pool)} />
      {children}
    </div>
  );
}

export function XHero({ eyebrow, title, lede, name, chip, ctas = true, children }) {
  const lines = String(title).split('\n');
  const head = lines.length > 1
    ? <>{lines.slice(0, -1).map((l, i) => <React.Fragment key={i}>{l}<br /></React.Fragment>)}<span className="r">{lines[lines.length - 1]}</span></>
    : (() => { const w = lines[0].split(' '); return w.length > 2 ? <>{w.slice(0, -2).join(' ')} <span className="r">{w.slice(-2).join(' ')}</span></> : <span className="r">{lines[0]}</span>; })();
  const variant = !name ? 'index' : ['split', 'band', 'split'][hash(name) % 3];
  const second = 'pv-02';
  const bg = variant === 'band' ? name : 'cg-02';
  return (
    <section className={`x-hero x-hero-${variant}`}>
      <XM name={bg} className="x-bg" /><i className="x-vig" /><i className="x-grain" /><i className="x-sweep" /><i className="x-lb t" /><i className="x-lb b" />
      <div className="x-w x-hero-in">
        <div className="x-hero-t">
          {eyebrow && <span className="x-eye">{eyebrow}</span>}
          <h1>{head}</h1>
          {lede && <p className="x-lede">{lede}</p>}
          {ctas && <div className="x-cta"><Link className="x-btn red" to="/contact">Book a growth audit<Arrow /></Link><Link className="x-btn outline" to="/services">See services<Arrow /></Link></div>}
          {children}
        </div>
        {name && variant !== 'band' && (
          <div className="x-hero-m">
            <XM name={name} className="x-hero-v">{chip && <span className="x-badge"><b>{chip[0]}</b><small>{chip[1]}</small></span>}</XM>
            {variant === 'split' && <XM name={second} className="x-hero-v2" />}
          </div>
        )}
      </div>
    </section>
  );
}
