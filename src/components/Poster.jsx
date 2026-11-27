import React from 'react';

// Neutral, premium placeholder frame (no characters). Real photos or videos in public/media replace it.
const P = [
  ['#ff5a1f', '#c4000f', '#5a0008', '#ffc83d'],
  ['#ffc83d', '#ff4a1c', '#a3000c', '#fff2c2'],
  ['#e0101f', '#8f0009', '#2a0004', '#ff8a2a'],
  ['#ff7a3c', '#d1001a', '#6e0008', '#ffe08a'],
  ['#c4000f', '#7a0000', '#2a0004', '#f5a623'],
];
export function Poster({ seed = 0 }) {
  const i = ((Math.abs(seed) % P.length) + P.length) % P.length;
  const [a, b, c, g] = P[i];
  const id = `po${i}`;
  const r = (n) => { const x = Math.sin((seed + 3) * 78.233 + n * 12.9898) * 43758.5453; return x - Math.floor(x); };
  return (
    <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}a`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={a} /><stop offset=".6" stopColor={b} /><stop offset="1" stopColor={c} /></linearGradient>
        <radialGradient id={`${id}g`} cx=".5" cy=".5" r=".5"><stop offset="0" stopColor={g} stopOpacity=".85" /><stop offset="1" stopColor={g} stopOpacity="0" /></radialGradient>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#fff" stopOpacity=".22" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
      </defs>
      <rect width="400" height="400" fill={`url(#${id}a)`} />
      <circle cx={80 + r(1) * 240} cy={60 + r(2) * 120} r="210" fill={`url(#${id}g)`} />
      <circle cx={320 - r(3) * 120} cy={380 - r(4) * 60} r="190" fill={`url(#${id}g)`} opacity=".55" />
      {[0, 1, 2].map((k) => <rect key={k} x={-80 + k * 150 + r(k) * 40} y="-40" width="46" height="520" fill={`url(#${id}s)`} transform={`rotate(24 200 200)`} />)}
      {[170, 120, 70].map((rr, k) => <circle key={k} cx="200" cy="200" r={rr} fill="none" stroke="#fff" strokeOpacity={0.16 - k * 0.03} strokeWidth="1.4" />)}
      <path d="M-10 330C90 280 170 360 260 320S380 270 420 300V420H-10z" fill="#fff" opacity=".06" />
    </svg>
  );
}
