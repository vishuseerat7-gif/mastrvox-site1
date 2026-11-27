import React from 'react';

// Original, theme-coloured illustrations used as default media. Real photos/videos placed in public/media/ replace them automatically.
const Bg = ({ id, a = '#d90a1a', b = '#7e0008' }) => (
  <>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>
    </defs>
    <rect width="640" height="400" fill={`url(#${id})`} />
    <circle cx="560" cy="60" r="150" fill="#fff" opacity=".06" />
    <circle cx="70" cy="380" r="170" fill="#f7c948" opacity=".09" />
  </>
);
const Win = ({ x, y, w, h, children, title }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="16" fill="#fff" />
    <rect x={x} y={y} width={w} height="30" rx="16" fill="#f4eee8" />
    <rect x={x} y={y + 16} width={w} height="14" fill="#f4eee8" />
    {[0, 1, 2].map((i) => <circle key={i} cx={x + 18 + i * 16} cy={y + 15} r="4.5" fill={['#e0453a', '#f7c948', '#6fcf97'][i]} />)}
    {title && <text x={x + 70} y={y + 19} fontSize="10" fill="#8a7d72" fontFamily="Inter,sans-serif">{title}</text>}
    {children}
  </g>
);
const Phone = ({ x: x0, y: y0, w: w0 = 170, h: h0 = 340, children, tilt = 0 }) => {
  const x = +x0, y = +y0, w = +w0, h = +h0;
  return (
  <g transform={`rotate(${tilt} ${x + w / 2} ${y + h / 2})`}>
    <rect x={x} y={y} width={w} height={h} rx="26" fill="#22040a" />
    <rect x={x + 6} y={y + 6} width={w - 12} height={h - 12} rx="21" fill="url(#phs)" />
    <rect x={x + w / 2 - 22} y={y + 12} width="44" height="8" rx="4" fill="#22040a" />
    {children}
  </g>
  );
};
const PhoneDefs = () => (
  <defs><linearGradient id="phs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff3b3b" /><stop offset=".55" stopColor="#c4000f" /><stop offset="1" stopColor="#5a0008" /></linearGradient></defs>
);
const Play = ({ cx, cy, r = 26 }) => (<g><circle cx={cx} cy={cy} r={r} fill="#fff" opacity=".95" /><path d={`M${cx - r * 0.3} ${cy - r * 0.48}L${cx + r * 0.52} ${cy}L${cx - r * 0.3} ${cy + r * 0.48}z`} fill="#c4000f" /></g>);
const Heart = ({ x, y, s = 1, f = '#fff' }) => (<path transform={`translate(${x} ${y}) scale(${s})`} d="M0 6C-8-2-3-10 0-5 3-10 8-2 0 6z" fill={f} />);

const ARTS = {
  serp: () => (
    <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice"><Bg id="g1" />
      <Win x="50" y="48" w="410" h="290" title="google.com/search">
        <rect x="70" y="96" width="370" height="32" rx="16" fill="#f4eee8" />
        <circle cx="90" cy="112" r="6" fill="none" stroke="#8a7d72" strokeWidth="2" />
        <text x="106" y="116" fontSize="11" fill="#6b5f57" fontFamily="Inter,sans-serif">best digital marketing agency</text>
        <rect x="70" y="146" width="370" height="54" rx="12" fill="#fff4cf" />
        <circle cx="92" cy="173" r="13" fill="#c4000f" /><text x="92" y="178" fontSize="13" fontWeight="800" textAnchor="middle" fill="#fff" fontFamily="Sora,sans-serif">1</text>
        <rect x="116" y="157" width="170" height="9" rx="4" fill="#c4000f" /><rect x="116" y="175" width="290" height="7" rx="3" fill="#d9c9a0" /><rect x="116" y="188" width="220" height="7" rx="3" fill="#d9c9a0" />
        {[0, 1].map((i) => (<g key={i}><rect x="76" y={216 + i * 52} width="150" height="8" rx="4" fill="#cfc3b8" /><rect x="76" y={232 + i * 52} width="340" height="6" rx="3" fill="#e6ddd4" /><rect x="76" y={244 + i * 52} width="280" height="6" rx="3" fill="#e6ddd4" /></g>))}
      </Win>
      <g><rect x="396" y="170" width="205" height="170" rx="18" fill="#fff" /><text x="414" y="198" fontSize="11" fill="#8a7d72" fontFamily="Inter,sans-serif">Organic traffic</text>
        <text x="414" y="226" fontSize="26" fontWeight="800" fill="#c4000f" fontFamily="Sora,sans-serif">+240%</text>
        <polyline points="414,320 450,300 484,306 520,270 556,252 584,214" fill="none" stroke="#f0a800" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="584" cy="214" r="7" fill="#c4000f" /></g>
    </svg>),
  chart: () => (
    <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice"><Bg id="g2" a="#c4000f" b="#6e0008" />
      <rect x="60" y="50" width="520" height="300" rx="22" fill="#fff" />
      {[0, 1, 2, 3].map((i) => <line key={i} x1="90" x2="550" y1={110 + i * 60} y2={110 + i * 60} stroke="#f0e6dc" strokeWidth="2" />)}
      {[50, 90, 70, 130, 110, 170, 150, 210].map((h, i) => <rect key={i} x={100 + i * 55} y={300 - h} width="30" height={h} rx="8" fill={i > 5 ? '#c4000f' : '#f7c948'} />)}
      <polyline points="115,250 170,215 225,235 280,180 335,195 390,140 445,150 500,95" fill="none" stroke="#7e0008" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="430" y="64" width="130" height="40" rx="20" fill="#7e0008" /><text x="495" y="90" fontSize="15" fontWeight="800" textAnchor="middle" fill="#fad05a" fontFamily="Sora,sans-serif">ROAS 3.8x</text>
    </svg>),
  reel: () => (
    <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice"><Bg id="g3" a="#f7c948" b="#c4000f" /><PhoneDefs />
      <Phone x="235" y="22" w="170" h="356">
        <Play cx={320} cy={170} r={30} />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <rect key={i} x={262 + i * 14} y={260 - (i % 3 + 1) * 8} width="6" height={(i % 3 + 1) * 16} rx="3" fill="#fff" opacity=".85" />)}
        <rect x="256" y="318" width="110" height="8" rx="4" fill="#fff" opacity=".9" /><rect x="256" y="334" width="76" height="6" rx="3" fill="#fff" opacity=".55" />
        <Heart x={384} y={230} s={1.5} /><circle cx="384" cy="262" r="7" fill="#fff" opacity=".9" /><circle cx="384" cy="290" r="7" fill="#fff" opacity=".9" />
      </Phone>
      <g opacity=".95"><rect x="70" y="120" width="130" height="46" rx="23" fill="#fff" /><text x="135" y="149" fontSize="14" fontWeight="800" textAnchor="middle" fill="#c4000f" fontFamily="Sora,sans-serif">1.2M views</text>
        <rect x="450" y="250" width="130" height="46" rx="23" fill="#fff" /><text x="515" y="279" fontSize="14" fontWeight="800" textAnchor="middle" fill="#c4000f" fontFamily="Sora,sans-serif">+48K likes</text></g>
    </svg>),
  store: () => (
    <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice"><Bg id="g4" />
      <Win x="50" y="44" w="540" h="312" title="yourstore.com/collection">
        {[0, 1, 2].map((i) => (<g key={i}><rect x={74 + i * 168} y="96" width="148" height="140" rx="14" fill={['#ffe3a8', '#ffd0cf', '#f6e7c3'][i]} />
          <circle cx={148 + i * 168} cy="160" r="34" fill={['#c4000f', '#f0a800', '#7e0008'][i]} opacity=".85" />
          <rect x={74 + i * 168} y="248" width="100" height="9" rx="4" fill="#bdb0a5" /><rect x={74 + i * 168} y="266" width="56" height="11" rx="5" fill="#c4000f" />
          <rect x={150 + i * 168} y="262" width="72" height="26" rx="13" fill="#f7c948" /><text x={186 + i * 168} y="280" fontSize="10" fontWeight="800" textAnchor="middle" fill="#3a0000" fontFamily="Sora,sans-serif">ADD</text></g>))}
        <rect x="74" y="310" width="492" height="10" rx="5" fill="#f0e6dc" />
      </Win>
      <circle cx="560" cy="62" r="26" fill="#f7c948" /><path d="M548 56h26l-4 16h-18zM553 52l3-8h12l3 8" fill="none" stroke="#3a0000" strokeWidth="3" strokeLinejoin="round" />
    </svg>),
  web: () => (
    <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice"><Bg id="g5" a="#e01022" b="#7e0008" />
      <Win x="40" y="44" w="420" h="300" title="yourbrand.com">
        <rect x="62" y="92" width="150" height="14" rx="7" fill="#c4000f" /><rect x="62" y="118" width="250" height="10" rx="5" fill="#d9ccc0" /><rect x="62" y="136" width="210" height="10" rx="5" fill="#d9ccc0" />
        <rect x="62" y="162" width="96" height="30" rx="15" fill="#f7c948" />
        <rect x="320" y="92" width="116" height="100" rx="14" fill="#ffe3a8" /><circle cx="378" cy="142" r="26" fill="#c4000f" opacity=".8" />
        {[0, 1, 2].map((i) => <rect key={i} x={62 + i * 130} y="214" width="112" height="90" rx="12" fill="#f4eee8" />)}
      </Win>
      <Phone x="470" y="70" w="132" h="270" tilt={6}>
        <rect x="486" y="112" width="100" height="10" rx="5" fill="#fff" /><rect x="486" y="132" width="70" height="8" rx="4" fill="#fff" opacity=".7" />
        <rect x="486" y="160" width="100" height="56" rx="10" fill="#fff" opacity=".9" /><rect x="486" y="226" width="100" height="26" rx="13" fill="#f7c948" />
      </Phone><PhoneDefs />
    </svg>),
  design: () => (
    <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice"><Bg id="g6" a="#fad05a" b="#c4000f" />
      <circle cx="230" cy="200" r="120" fill="#c4000f" /><rect x="260" y="90" width="210" height="210" rx="34" fill="#fff" transform="rotate(8 365 195)" />
      <path d="M300 280 C 340 150, 420 150, 450 90" stroke="#c4000f" strokeWidth="6" fill="none" strokeLinecap="round" />
      {[[300, 280], [450, 90]].map(([a, b], i) => <rect key={i} x={a - 8} y={b - 8} width="16" height="16" fill="#fff" stroke="#c4000f" strokeWidth="3" />)}
      {['#c4000f', '#f7c948', '#7e0008', '#fff'].map((c, i) => <circle key={i} cx={520 + (i % 2) * 44} cy={110 + Math.floor(i / 2) * 44} r="18" fill={c} stroke="#00000014" strokeWidth="2" />)}
      <text x="150" y="215" fontSize="64" fontWeight="800" fill="#fff" fontFamily="Sora,sans-serif">Aa</text>
    </svg>),
  video: () => (
    <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice"><Bg id="g7" a="#8a0010" b="#2a0004" />
      <rect x="60" y="40" width="330" height="186" rx="16" fill="#1c0307" /><rect x="70" y="50" width="310" height="166" rx="10" fill="url(#g7b)" /><defs><linearGradient id="g7b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff4b3a" /><stop offset="1" stopColor="#f7c948" /></linearGradient></defs>
      <Play cx={225} cy={133} r={30} />
      <rect x="410" y="60" width="170" height="14" rx="7" fill="#fff" opacity=".85" /><rect x="410" y="86" width="120" height="10" rx="5" fill="#fff" opacity=".5" />
      <rect x="40" y="258" width="560" height="110" rx="14" fill="#fff" opacity=".96" />
      {[[60, 120, '#c4000f'], [190, 90, '#f7c948'], [290, 150, '#7e0008'], [450, 120, '#f0a800']].map(([x, w, c], i) => <rect key={i} x={x} y={276} width={w} height="26" rx="8" fill={c} />)}
      {[[60, 70, '#f7c948'], [140, 130, '#c4000f'], [280, 80, '#7e0008'], [370, 140, '#f7c948']].map(([x, w, c], i) => <rect key={i} x={x} y={314} width={w} height="26" rx="8" fill={c} opacity=".9" />)}
      <rect x="318" y="262" width="3" height="100" fill="#3a0000" /><path d="M311 262h17l-8.5 11z" fill="#3a0000" />
    </svg>),
  ugc: () => (
    <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice"><Bg id="g8" a="#ff5a3c" b="#a3000c" /><PhoneDefs />
      <Phone x="150" y="40" w="150" h="320" tilt={-7}><circle cx="225" cy="150" r="36" fill="#ffd9b0" /><path d="M190 222c8-28 62-28 70 0v40h-70z" fill="#fff" /><Play cx={225} cy={300} r={0} /></Phone>
      <Phone x="340" y="30" w="150" h="330" tilt={6}><circle cx="415" cy="150" r="36" fill="#f3c08a" /><path d="M380 222c8-28 62-28 70 0v40h-70z" fill="#f7c948" /></Phone>
      {[0, 1, 2, 3, 4].map((i) => <path key={i} transform={`translate(${255 + i * 24} 370) scale(1.9)`} d="M0-5l1.5 3.5 3.8.4-2.9 2.5.9 3.7L0 3 -3.3 5.1l.9-3.7-2.9-2.5 3.8-.4z" fill="#fad05a" />)}
    </svg>),
  social: () => (
    <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice"><Bg id="g9" a="#d90a1a" b="#7e0008" />
      <rect x="150" y="30" width="340" height="340" rx="22" fill="#fff" />
      <circle cx="186" cy="68" r="16" fill="#c4000f" /><rect x="212" y="58" width="100" height="9" rx="4" fill="#3a0000" /><rect x="212" y="74" width="60" height="6" rx="3" fill="#bdb0a5" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <rect key={i} x={168 + (i % 3) * 106} y={104 + Math.floor(i / 3) * 86} width="98" height="78" rx="10" fill={['#c4000f', '#f7c948', '#ffe3a8', '#7e0008', '#ff6a4a', '#f0a800'][i % 6]} opacity={i % 2 ? 0.9 : 1} />)}
      <Heart x={520} y={110} s={3} f="#f7c948" /><rect x="500" y="150" width="86" height="34" rx="17" fill="#fff" /><text x="543" y="173" fontSize="13" fontWeight="800" textAnchor="middle" fill="#c4000f" fontFamily="Sora,sans-serif">12.4K</text>
    </svg>),
  ads: () => (
    <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice"><Bg id="g10" a="#c4000f" b="#5a0008" />
      <polygon points="80,60 560,60 470,150 170,150" fill="#fff" opacity=".95" /><polygon points="170,168 470,168 400,250 240,250" fill="#fad05a" /><polygon points="240,268 400,268 360,340 280,340" fill="#fff" opacity=".95" />
      <text x="320" y="112" fontSize="22" fontWeight="800" textAnchor="middle" fill="#c4000f" fontFamily="Sora,sans-serif">10,000 reach</text>
      <text x="320" y="216" fontSize="22" fontWeight="800" textAnchor="middle" fill="#7e0008" fontFamily="Sora,sans-serif">640 clicks</text>
      <text x="320" y="312" fontSize="20" fontWeight="800" textAnchor="middle" fill="#c4000f" fontFamily="Sora,sans-serif">58 sales</text>
    </svg>),
  influ: () => (
    <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice"><Bg id="g11" a="#f7c948" b="#c4000f" />
      {[[320, 200, 62, '#fff'], [140, 110, 40, '#fff'], [510, 100, 44, '#fff'], [150, 300, 38, '#fff'], [500, 300, 42, '#fff']].map(([x, y, r], i) => (<g key={i}>
        {i > 0 && <line x1="320" y1="200" x2={x} y2={y} stroke="#fff" strokeWidth="3" strokeDasharray="6 8" opacity=".8" />}
        <circle cx={x} cy={y} r={r} fill={i === 0 ? '#c4000f' : '#fff'} /><circle cx={x} cy={y - r * 0.18} r={r * 0.34} fill={i === 0 ? '#ffd9b0' : '#d99a7a'} /><path d={`M${x - r * 0.6} ${y + r * 0.7}c${r * 0.15}-${r * 0.6} ${r * 1.05}-${r * 0.6} ${r * 1.2} 0z`} fill={i === 0 ? '#fff' : '#c4000f'} />
        {i > 0 && <rect x={x - 38} y={y + r + 8} width="76" height="24" rx="12" fill="#3a0000" />}{i > 0 && <text x={x} y={y + r + 25} fontSize="11" fontWeight="800" textAnchor="middle" fill="#fad05a" fontFamily="Sora,sans-serif">{['', '120K', '85K', '240K', '60K'][i]}</text>}
      </g>))}
    </svg>),
  team: () => (
    <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice"><Bg id="g12" />
      {[[140, 250, 56], [250, 220, 66], [370, 215, 70], [490, 235, 60]].map(([x, y, r], i) => (<g key={i}>
        <circle cx={x} cy={y - r * 0.95} r={r * 0.5} fill={['#ffd9b0', '#e8b48a', '#f3c08a', '#d99a7a'][i]} />
        <path d={`M${x - r} ${y + r * 1.3}c0-${r * 1.2} ${r * 2}-${r * 1.2} ${r * 2} 0z`} fill={['#fff', '#f7c948', '#fff', '#fad05a'][i]} opacity=".96" /></g>))}
    </svg>),
};
export const ART_KEYS = Object.keys(ARTS);
export const Art = ({ k = 'serp' }) => (ARTS[k] || ARTS.serp)();

// Abstract "scene" used for industry / blog tiles. seed picks the palette and skyline.
const PAL = [['#d90a1a', '#6e0008', '#f7c948'], ['#f7c948', '#c4000f', '#fff'], ['#8a0010', '#2a0004', '#fad05a'], ['#ff5a3c', '#a3000c', '#fff0b0'], ['#c4000f', '#f7c948', '#fff'], ['#e8a600', '#7e0008', '#fff']];
export function Scene({ seed = 0 }) {
  const p = PAL[seed % PAL.length];
  const rnd = (n) => { const x = Math.sin((seed + 1) * 91.7 + n * 12.9898) * 43758.5453; return x - Math.floor(x); };
  const id = `sc${seed}`;
  return (
    <svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={p[0]} /><stop offset="1" stopColor={p[1]} /></linearGradient></defs>
      <rect width="300" height="400" fill={`url(#${id})`} />
      <circle cx={70 + rnd(1) * 160} cy={90 + rnd(2) * 50} r={44 + rnd(3) * 30} fill={p[2]} opacity=".9" />
      {Array.from({ length: 7 }).map((_, i) => { const h = 90 + rnd(i + 5) * 150; return <rect key={i} x={i * 44 - 6} y={400 - h} width="40" height={h} rx="3" fill="#000" opacity={0.22 + (i % 3) * 0.1} />; })}
      {Array.from({ length: 22 }).map((_, i) => <rect key={i} x={10 + (i % 7) * 44} y={250 + Math.floor(i / 7) * 36 + rnd(i) * 10} width="9" height="12" rx="2" fill={p[2]} opacity=".55" />)}
    </svg>
  );
}
