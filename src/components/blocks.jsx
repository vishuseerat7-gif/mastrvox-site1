import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Art, Scene } from './Art.jsx';
import { Poster } from './Poster.jsx';
import { Arrow } from './ui.jsx';

const BASE = import.meta.env.BASE_URL + 'media/';

const PV = ['pv-01', 'pv-02', 'pv-03', 'pv-05', 'pv-06', 'pv-10', 'pv-11', 'pv-12', 'pv-14'];
const PP = ['pp-01', 'pp-02', 'pp-03', 'pp-04', 'pp-05', 'pp-06'];
const PI = ['pi-01', 'pi-02', 'pi-03', 'pi-04', 'pi-05', 'pi-06', 'pi-07', 'pi-08', 'pi-09', 'pi-10', 'pi-12', 'pi-14'];
const hash = (s) => { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; };
const poolFor = (name, video, ratio) => { if (!name) return null; const h = hash(name); return video ? PV[h % PV.length] : (ratio === '4/5' ? PP : PI)[h % (ratio === '4/5' ? PP : PI).length]; };

/** Media slot. Shows generated art by default. Drop public/media/<name>.jpg or <name>.mp4 and it replaces the art.
 *  If that exact file is missing, a curated pool clip/photo fills the slot, so no tile stays empty. */
export function Media({ name, art = 'serp', scene, pa, video = false, ratio = '16/10', className = '', fb, children }) {
  const pool = poolFor(name, video, ratio);
  const [n, setN] = useState(name);
  const [img, setImg] = useState(!!name && !video);
  const [vid, setVid] = useState(!!name && video);
  const swap = () => { if (n === name && pool) { setN(pool); setImg(!video); setVid(video); } else { setImg(false); setVid(false); } };
  return (
    <div className={`media ${className}`} style={{ aspectRatio: ratio }}>
      <Poster seed={pa !== undefined ? pa : scene !== undefined ? scene : String(art).length + String(art).charCodeAt(0)} />
      {img && <img src={`${BASE}${n}.jpg`} alt="" loading="lazy" onError={swap} />}
      {vid && <video src={`${BASE}${n}.mp4`} autoPlay muted loop playsInline preload="metadata" onError={swap} />}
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
