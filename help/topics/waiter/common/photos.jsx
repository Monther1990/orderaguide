// Simple drawn stand-ins for the restaurant's dish photos (no external images).
// Each fills its box (4:3 or square) like an object-fit: cover photo.
const BG = { wood: '#5b3d29', dark: '#3b2a20', stone: '#7d7a73', linen: '#d9cbb3', slate: '#4b4f55' };

function Plate({ r = 46, rim = '#8e9da0', face = '#b9c4c3' }) {
  return (
    <g>
      <circle cx="80" cy="62" r={r + 6} fill="rgba(0,0,0,0.25)" />
      <circle cx="80" cy="60" r={r + 4} fill={rim} />
      <circle cx="80" cy="60" r={r - 4} fill={face} />
    </g>
  );
}

function Grains({ cx, cy, rx, ry, color = '#f4d27a', n = 40, seed = 1 }) {
  const out = [];
  let x = seed * 9301 + 49297;
  const rnd = () => ((x = (x * 9301 + 49297) % 233280) / 233280);
  for (let i = 0; i < n; i++) {
    const a = rnd() * Math.PI * 2;
    const d = Math.sqrt(rnd());
    out.push(<ellipse key={i} cx={cx + Math.cos(a) * rx * d} cy={cy + Math.sin(a) * ry * d} rx="2.2" ry="0.9" transform={`rotate(${rnd() * 180} ${cx + Math.cos(a) * rx * d} ${cy + Math.sin(a) * ry * d})`} fill={color} opacity="0.85" />);
  }
  return <g>{out}</g>;
}

const DRAW = {
  machboos: () => (
    <>
      <rect width="160" height="120" fill={BG.wood} />
      <Plate />
      <ellipse cx="80" cy="60" rx="38" ry="34" fill="#e0a43a" />
      <Grains cx={80} cy={60} rx={36} ry={32} color="#f6d68a" n={60} seed={3} />
      <path d="M62 52c4-10 18-12 24-4 5 7 2 17-8 19-9 2-19-5-16-15z" fill="#8a4a21" />
      <path d="M84 62c6-8 19-6 21 3 2 8-6 14-14 12-7-2-10-9-7-15z" fill="#9b5527" />
      <circle cx="73" cy="56" r="1.6" fill="#4d7a35" /><circle cx="94" cy="66" r="1.6" fill="#4d7a35" /><circle cx="68" cy="62" r="1.4" fill="#4d7a35" />
      <path d="M100 78l14-4-4 12z" fill="#f2d54e" />
    </>
  ),
  shuwa: () => (
    <>
      <rect width="160" height="120" fill={BG.dark} />
      <Plate rim="#a6b0ad" face="#c9d0cc" />
      <path d="M48 48c10-14 34-16 44-6-6 10-24 16-44 6z" fill="#efc14e" />
      <Grains cx={68} cy={44} rx={20} ry={8} color="#fbe39b" n={30} seed={7} />
      <path d="M56 64c6-14 30-18 38-4 6 12-4 24-20 22-12-1-22-8-18-18z" fill="#4a2a19" />
      <path d="M62 66c8-4 18-4 26 0M60 72c10-3 20-2 28 2" stroke="#6d4129" strokeWidth="2" fill="none" />
      <circle cx="104" cy="52" r="8" fill="#c8402b" /><path d="M98 64l16 6M100 70l12 2" stroke="#e86f9a" strokeWidth="4" strokeLinecap="round" />
      <path d="M96 76c4 2 10 2 14-2" stroke="#4e8a3a" strokeWidth="3" fill="none" strokeLinecap="round" />
    </>
  ),
  hammour: () => (
    <>
      <rect width="160" height="120" fill="#e9e6e1" />
      <circle cx="84" cy="62" r="50" fill="#262624" />
      <circle cx="84" cy="62" r="42" fill="#efe5cf" />
      <path d="M58 52c8-6 20-4 26 2l-2 10c-8-2-16 0-24-2z" fill="#e8a272" /><path d="M86 70c8-6 20-4 24 2l-2 9c-8-1-15 0-22-1z" fill="#e39a69" />
      {[[66, 72], [74, 44], [98, 52], [104, 74], [80, 84], [62, 62]].map(([x, y], i) => <path key={i} d={`M${x} ${y}c4-4 10-3 11 2-4 4-9 4-11-2z`} fill="#3d6b2c" />)}
    </>
  ),
  prawns: () => (
    <>
      <rect width="160" height="120" fill={BG.slate} />
      <Plate rim="#9aa7ad" face="#c4cdd0" />
      {[[62, 50, 0], [86, 46, 30], [70, 70, -20], [96, 68, 15]].map(([x, y, r], i) => (
        <g key={i} transform={`rotate(${r} ${x} ${y})`}>
          <path d={`M${x - 12} ${y}a12 11 0 1 1 22 4`} stroke="#f08a5d" strokeWidth="8" fill="none" strokeLinecap="round" />
          <path d={`M${x - 10} ${y - 2}a10 9 0 1 1 18 3`} stroke="#fbb38a" strokeWidth="2" fill="none" />
        </g>
      ))}
    </>
  ),
  taouk: () => (
    <>
      <rect width="160" height="120" fill={BG.wood} />
      <ellipse cx="80" cy="62" rx="62" ry="44" fill="#c99a62" />
      <ellipse cx="80" cy="60" rx="56" ry="38" fill="#d6ab73" />
      {[0, 1, 2].map((i) => <rect key={i} x={56 + i * 4} y={40 + i * 13} width="52" height="11" rx="5" fill="#c58046" transform={`rotate(-12 80 60)`} />)}
      {[0, 1, 2].map((i) => <path key={i} d={`M${60 + i * 14} 40l-6 34`} stroke="#7a4120" strokeWidth="1.5" />)}
      <path d="M40 54c6-6 14-4 16 2" stroke="#e05a2a" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M104 80c6 2 12 0 16-6" stroke="#4e8a3a" strokeWidth="5" fill="none" strokeLinecap="round" />
      <circle cx="112" cy="50" r="7" fill="#f2e06a" />
    </>
  ),
  hummus: () => (
    <>
      <rect width="160" height="120" fill={BG.linen} />
      <circle cx="80" cy="62" r="46" fill="#7f8a86" />
      <circle cx="80" cy="60" r="40" fill="#ead6a8" />
      <path d="M80 34c14 0 24 12 22 24-2 14-18 20-28 14-8-5-6-16 4-16 8 0 8 8 2 8" stroke="#d6bd86" strokeWidth="4" fill="none" />
      <path d="M68 58c6 4 18 4 24 0" stroke="#c9a23a" strokeWidth="5" fill="none" opacity="0.8" />
      {[[70, 50], [90, 50], [80, 66], [74, 62], [88, 62]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3" fill="#d9b46b" />)}
      {[[76, 46], [86, 56], [70, 64], [92, 66]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.2" fill="#b8321f" />)}
    </>
  ),
  karak: () => (
    <>
      <rect width="160" height="120" fill="#cdb89b" />
      <ellipse cx="80" cy="76" rx="44" ry="16" fill="#efe9df" />
      <path d="M56 40h48l-6 40H62z" fill="#f6f1e8" />
      <ellipse cx="80" cy="40" rx="24" ry="7" fill="#c3864a" />
      <path d="M104 48c10 0 12 14 0 16" stroke="#f6f1e8" strokeWidth="5" fill="none" />
    </>
  ),
  milkcake: () => (
    <>
      <rect width="160" height="120" fill="#e7dfd3" />
      <ellipse cx="80" cy="80" rx="52" ry="18" fill="#fbfaf7" />
      <path d="M48 60l58-16 10 20-58 18z" fill="#f4e7c5" />
      <path d="M48 60l58-16 10 20-58 18z" fill="none" stroke="#e5d2a3" />
      <path d="M48 56l58-16 10 20-58 18z" fill="#e9b04a" opacity="0.9" />
      <circle cx="90" cy="52" r="2" fill="#b5401e" /><circle cx="76" cy="58" r="1.6" fill="#b5401e" />
    </>
  ),
  latte: () => (
    <>
      <rect width="160" height="120" fill="#b9a58b" />
      <path d="M62 24h36l-4 72H66z" fill="#f3ede3" opacity="0.9" />
      <path d="M64 56h32l-2 40H66z" fill="#a8693c" />
      <path d="M63 40h34l-1 16H64z" fill="#e9d8bd" />
    </>
  ),
};

/** A drawn dish "photo". kind: machboos | shuwa | hammour | prawns | taouk | hummus | karak | milkcake | latte */
export function DishPhoto({ kind, style, grey }) {
  const draw = DRAW[kind];
  return (
    <svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice" style={{ display: 'block', width: '100%', height: '100%', filter: grey ? 'grayscale(0.8)' : undefined, ...style }} aria-hidden="true">
      {draw ? draw() : <rect width="160" height="120" fill="#fdfbf8" />}
    </svg>
  );
}
