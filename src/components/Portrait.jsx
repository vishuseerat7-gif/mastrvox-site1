import React from 'react';

// Original portrait (9:16) reel art. Photos or videos dropped into public/media replace it.
const PAL = [
  ['#ff4a2b', '#6e0007', '#ffd166'],
  ['#ffb347', '#c4000f', '#ffffff'],
  ['#ffd45e', '#d1001a', '#3a0000'],
  ['#ff6a4d', '#4d0007', '#fff0b0'],
  ['#ffcf5a', '#e2330f', '#ffffff'],
];

const Star = ({ x, y, s = 1, f = '#fff', o = 0.9 }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0-12C1.5-4 4-1.5 12 0 4 1.5 1.5 4 0 12-1.5 4-4 1.5-12 0-4-1.5-1.5-4 0-12z" fill={f} opacity={o} />
);

const Person = ({ x, y, s = 1, skin = '#f1c09a', hair = '#2a0d0d', top = '#fff', shades = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-92 210c6-70 40-96 92-96s86 26 92 96z" fill={top} />
    <rect x="-16" y="84" width="32" height="40" rx="14" fill={skin} />
    <ellipse cx="0" cy="40" rx="46" ry="54" fill={hair} />
    <ellipse cx="0" cy="52" rx="38" ry="46" fill={skin} />
    <path d="M-40 34c8-32 70-34 80 0-10-12-22-18-40-18s-30 6-40 18z" fill={hair} />
    {shades ? <rect x="-30" y="46" width="60" height="14" rx="7" fill="#1b0508" /> : (<><circle cx="-14" cy="54" r="3.4" fill="#2a0d0d" /><circle cx="14" cy="54" r="3.4" fill="#2a0d0d" /></>)}
    <path d="M-12 74c7 7 17 7 24 0" stroke="#a3202a" strokeWidth="3.4" fill="none" strokeLinecap="round" />
  </g>
);

export function Portrait({ k = 0 }) {
  const i = ((k % 5) + 5) % 5;
  const [a, b, c] = PAL[i];
  const id = `pt${i}`;
  return (
    <svg viewBox="0 0 270 480" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2=".8" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>
        <filter id={`${id}f`}><feGaussianBlur stdDeviation="26" /></filter>
        <linearGradient id={`${id}m`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" /><stop offset=".5" stopColor="#ffe9b0" /><stop offset="1" stopColor="#e9b04a" /></linearGradient>
      </defs>
      <rect width="270" height="480" fill={`url(#${id})`} />
      <g filter={`url(#${id}f)`}><circle cx="40" cy="90" r="90" fill={c} opacity=".38" /><circle cx="240" cy="400" r="110" fill="#ffd166" opacity=".35" /><circle cx="220" cy="120" r="60" fill="#fff" opacity=".18" /></g>
      {i === 0 && (<g>
        {[150, 118, 86].map((r, n) => <circle key={n} cx="135" cy="260" r={r} fill="none" stroke="#fff" strokeOpacity={0.35 - n * 0.08} strokeWidth="1.5" />)}
        <ellipse cx="135" cy="410" rx="86" ry="14" fill="#000" opacity=".28" />
        <rect x="88" y="190" width="94" height="214" rx="26" fill={`url(#${id}m)`} />
        <rect x="108" y="156" width="54" height="42" rx="10" fill="#1b0508" /><rect x="116" y="140" width="38" height="22" rx="6" fill="#c4000f" />
        <rect x="88" y="262" width="94" height="64" fill="#c4000f" /><text x="135" y="306" textAnchor="middle" fontFamily="Sora,sans-serif" fontWeight="800" fontSize="40" fill="#ffd166">M</text>
        <path d="M100 206c-4 60-4 130 0 190" stroke="#fff" strokeOpacity=".8" strokeWidth="6" fill="none" strokeLinecap="round" />
        <Star x="56" y="170" s={1.2} /><Star x="214" y="214" s={0.9} /><Star x="204" y="360" s={1.4} f="#ffd166" /><Star x="50" y="330" s={0.8} />
      </g>)}
      {i === 1 && (<g>
        {[0, 1, 2].map((n) => <rect key={n} x="-10" y={96 + n * 70} width="290" height="8" fill="#fff" opacity=".14" />)}
        <Person x="135" y="196" s={1.05} skin="#f3c9a4" top="#fff" />
        <ellipse cx="135" cy="372" rx="64" ry="14" fill="#7a0008" /><path d="M71 372c0-48 128-48 128 0z" fill="#ff5a1f" /><rect x="92" y="338" width="86" height="10" rx="5" fill="#ffd166" />
        <ellipse cx="82" cy="376" rx="14" ry="18" fill="#f3c9a4" /><ellipse cx="188" cy="376" rx="14" ry="18" fill="#f3c9a4" />
        <rect x="150" y="70" width="104" height="34" rx="17" fill="#fff" /><path d="M170 104l-8 14 24-14z" fill="#fff" /><rect x="164" y="82" width="70" height="8" rx="4" fill="#c4000f" /><rect x="164" y="94" width="42" height="5" rx="2.5" fill="#d9c9a0" />
      </g>)}
      {i === 2 && (<g>
        <rect x="34" y="60" width="202" height="380" rx="20" fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth="3" /><path d="M58 90l50 110M190 70l-30 80" stroke="#fff" strokeOpacity=".25" strokeWidth="14" strokeLinecap="round" />
        <Person x="135" y="190" s={1.1} skin="#d9a07a" hair="#1b0508" top="#f7c948" shades />
        <path d="M60 330c20-18 130-18 150 0v110H60z" fill="#7e0008" opacity=".5" />
        <rect x="170" y="300" width="50" height="30" rx="6" fill="#fff" transform="rotate(8 195 315)" /><text x="195" y="320" textAnchor="middle" fontFamily="Sora" fontWeight="800" fontSize="12" fill="#c4000f" transform="rotate(8 195 315)">NEW</text>
        <Star x="52" y="130" s={1} /><Star x="222" y="410" s={1.2} f="#ffd166" />
      </g>)}
      {i === 3 && (<g>
        {Array.from({ length: 18 }).map((_, n) => <rect key={n} x={(n * 53) % 250 + 8} y={(n * 97) % 220 + 20} width="7" height="12" rx="2" fill={['#fff', '#ffd166', '#c4000f'][n % 3]} transform={`rotate(${n * 41} ${(n * 53) % 250 + 10} ${(n * 97) % 220 + 26})`} opacity=".9" />)}
        <ellipse cx="135" cy="330" rx="110" ry="30" fill="#ffe08a" opacity=".5" />
        <path d="M50 300l85-50 85 50-85 50z" fill="#ffd166" /><path d="M50 300v90l85 50v-90z" fill="#c4000f" /><path d="M220 300v90l-85 50v-90z" fill="#8a0010" />
        <path d="M135 340v90" stroke="#ffe08a" strokeWidth="10" /><path d="M50 345l85 50 85-50" stroke="#ffe08a" strokeWidth="10" fill="none" />
        <path d="M100 280l-40-40 50 14zM170 280l40-40-50 14z" fill="#fff" opacity=".9" />
        <ellipse cx="46" cy="280" rx="16" ry="22" fill="#f1c09a" /><ellipse cx="224" cy="280" rx="16" ry="22" fill="#f1c09a" />
        <circle cx="135" cy="240" r="46" fill="#fff" opacity=".28" /><Star x="135" y="236" s={2.2} f="#fff" />
      </g>)}
      {i === 4 && (<g>
        {Array.from({ length: 22 }).map((_, n) => <circle key={n} cx={(n % 5) * 62 - 6 + (Math.floor(n / 5) % 2) * 30} cy={Math.floor(n / 5) * 62 + 10} r="34" fill={['#ff9a3c', '#ff6a1f', '#ffc247'][n % 3]} opacity=".85" />)}
        <ellipse cx="135" cy="420" rx="70" ry="12" fill="#000" opacity=".3" />
        <rect x="92" y="150" width="86" height="268" rx="22" fill={`url(#${id}m)`} /><rect x="92" y="236" width="86" height="96" fill="#c4000f" />
        <text x="135" y="296" textAnchor="middle" fontFamily="Sora,sans-serif" fontWeight="800" fontSize="44" fill="#ffd166">M</text>
        <rect x="104" y="140" width="62" height="14" rx="7" fill="#d9d9d9" />
        <circle cx="206" cy="120" r="38" fill="#fff" /><text x="206" y="116" textAnchor="middle" fontFamily="Sora" fontWeight="800" fontSize="22" fill="#c4000f">-30%</text><text x="206" y="136" textAnchor="middle" fontFamily="Inter" fontWeight="700" fontSize="10" fill="#7e0008">TODAY</text>
        <Star x="52" y="360" s={1.1} /><Star x="224" y="300" s={0.8} />
      </g>)}
    </svg>
  );
}
