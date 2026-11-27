import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Art, Scene } from './Art.jsx';
import { Poster } from './Poster.jsx';
import { Arrow } from './ui.jsx';

const BASE = import.meta.env.BASE_URL + 'media/';

/** Media slot. Shows generated art by default. Drop public/media/<name>.jpg or <name>.mp4 and it replaces the art. */
export function Media({ name, art = 'serp', scene, pa, video = false, ratio = '16/10', className = '', fb, children }) {
  const [img, setImg] = useState(!!name);
  const [vid, setVid] = useState(!!name && video);
  return (
    <div className={`media ${className}`} style={{ aspectRatio: ratio }}>
      <Poster seed={pa !== undefined ? pa : scene !== undefined ? scene : String(art).length + String(art).charCodeAt(0)} />
      {img && <img src={`${BASE}${name}.jpg`} alt="" loading="lazy" onError={() => setImg(false)} />}
      {vid && <video src={`${BASE}${name}.mp4`} autoPlay muted loop playsInline onError={() => setVid(false)} />}
      {video && <span className="mplay" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg></span>}
      {!img && !vid && fb}
      {children}
    </div>
  );
}

export const Marquee = ({ items, tone = 'light' }) => (
  <div className={`marq ${tone}`} aria-hidden="true">
    <div className="mq-track">{[0, 1].map((k) => (<div className="mq-set" key={k}>{items.map((t, i) => <span key={i}>{t}<i /></span>)}</div>))}</div>
  </div>
);

function Count({ to, suf = '', pre = '' }) {
  const ref = useRef(null); const [v, setV] = useState(0);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    let raf; const run = () => { const t0 = performance.now(); const tick = (n) => { const k = Math.min(1, (n - t0) / 1400); setV(Math.round(to * (1 - Math.pow(1 - k, 3)))); if (k < 1) raf = requestAnimationFrame(tick); }; raf = requestAnimationFrame(tick); };
    if (!('IntersectionObserver' in window)) { setV(to); return; }
    const io = new IntersectionObserver((e) => { if (e[0].isIntersecting) { run(); io.disconnect(); } }, { threshold: 0.4 });
    io.observe(el); return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to]);
  return <b ref={ref}>{pre}{v}{suf}</b>;
}
export const Stats = ({ items }) => (
  <div className="nstats">
    {items.map(([n, s, l, p], i) => (<div className="nstat rv" key={i}><Count to={n} suf={s} pre={p || ''} /><small>{l}</small></div>))}
  </div>
);

export const Zig = ({ items }) => (
  <div className="zigs">
    {items.map((it, i) => (
      <div className={`zig${i % 2 ? ' rev' : ''}`} key={i}>
        <div className="zt rv"><span className="bign">{String(i + 1).padStart(2, '0')}</span><h3>{it.t}</h3><p>{it.d}</p>{it.to && <Link className="more" to={it.to}>Explore <Arrow /></Link>}</div>
        <div className="zm rv"><Media art={it.art} name={it.name} video={it.video} ratio="16/11" /></div>
      </div>
    ))}
  </div>
);

export function Rail({ items }) {
  const ref = useRef(null);
  const by = (d) => ref.current && ref.current.scrollBy({ left: d * 300, behavior: 'smooth' });
  return (
    <div className="railw">
      <div className="rail" ref={ref}>
        {items.map((it, i) => (
          <Link to={it.to} className="rt" key={it.to}>
            <Media scene={i + (it.off || 0)} name={it.name} ratio="3/4" />
            <span className="rl"><small>{String(i + 1).padStart(2, '0')}</small><b>{it.t}</b></span>
          </Link>
        ))}
      </div>
      <div className="rbtn"><button type="button" aria-label="Previous" onClick={() => by(-1)}>←</button><button type="button" aria-label="Next" onClick={() => by(1)}>→</button></div>
    </div>
  );
}

export const Ghost = ({ children }) => <span className="ghost" aria-hidden="true">{children}</span>;
