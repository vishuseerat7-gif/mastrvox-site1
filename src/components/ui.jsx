import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

export const Lines = ({ text }) =>
  String(text).split('\n').map((l, i, a) => (<React.Fragment key={i}>{l}{i < a.length - 1 && <br />}</React.Fragment>));

export function usePageTitle(t) {
  useEffect(() => { document.title = t ? `${t} | MASTRVOX` : 'MASTRVOX | Digital Marketing Agency'; }, [t]);
}

export function PageHero({ eyebrow, title, lede, ctas = true, children }) {
  return (
    <section className="phero">
      <div className="wrap">
        <span className="eyebrow gold">{eyebrow}</span>
        <h1><Lines text={title} /></h1>
        <p>{lede}</p>
        {ctas && (
          <div className="phc">
            <Link className="btn gold" to="/contact">Book Growth Audit <Arrow /></Link>
            <Link className="btn line" to="/services">See all services</Link>
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

export const Sec = ({ variant = '', children }) => (
  <section className={`psec ${variant}`.trim()}><div className="wrap">{children}</div></section>
);

export const SHead = ({ eyebrow, title, text }) => (
  <div className="shead rv"><span className="eyebrow">{eyebrow}</span><h2><Lines text={title} /></h2>{text && <p>{text}</p>}</div>
);

// items: [{t, d, to?}]
export const Rows = ({ items, variant = 'rws' }) => (
  <div className={variant}>
    {items.map((it, i) => (
      <div className="rw rv" key={i}>
        <span className="n">{String(i + 1).padStart(2, '0')}</span>
        <h3>{it.to ? <Link to={it.to}>{it.t}</Link> : it.t}</h3>
        <p>{it.d}</p>
      </div>
    ))}
  </div>
);

export const Chips = ({ items }) => (
  <div className="chipr rv">
    {items.map((c) => (typeof c === 'string' ? <span key={c}>{c}</span> : <Link key={c.to} to={c.to} className="chipl">{c.t}</Link>))}
  </div>
);

export function Accordion({ items }) {
  const [open, setOpen] = useState(-1);
  const canHover = typeof matchMedia !== 'undefined' && matchMedia('(hover:hover) and (pointer:fine)').matches;
  return (
    <div className="acc">
      {items.map((it, i) => (
        <div key={i} className={`ai rv${open === i ? ' open' : ''}`} onMouseEnter={() => canHover && setOpen(i)}>
          <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            <span className="no">{String(i + 1).padStart(2, '0')}</span>
            <h3>{it.q}</h3>
            <span className="pl" aria-hidden="true" />
          </button>
          <div className="pn"><div><div className="pb"><p>{it.a}</p></div></div></div>
        </div>
      ))}
    </div>
  );
}

export const CTA = () => (
  <section className="pcta">
    <div className="wrap">
      <h2>Ready to get all eyes on your brand?</h2>
      <p>Free 30-minute strategy call. Honest review of your current marketing. A clear plan with no pressure.</p>
      <Link className="btn gold" to="/contact">Book a Free Strategy Call <Arrow /></Link>
    </div>
  </section>
);
