/*
  Front cover — a letterpressed card: an embossed border of pearls and tiny
  flowers, the name set in small capitals with a swash initial, and an oval
  window cut through to a striped paper beneath. A pen-written line below.
*/

function EmbossedBorder({ id }: { id: string }) {
  // pearls along a rectangle, a small flower every few pearls, rosettes at the corners
  const x0 = 54, y0 = 56, x1 = 486, y1 = 704;
  const step = 14.4;
  const items: React.ReactNode[] = [];
  const flower = (x: number, y: number, r: number, k: string) => (
    <g key={k} transform={`translate(${x},${y})`}>
      {Array.from({ length: 6 }).map((_, i) => (
        <ellipse key={i} cx="0" cy={-r * 0.62} rx={r * 0.36} ry={r * 0.55} transform={`rotate(${i * 60})`} />
      ))}
      <circle r={r * 0.34} />
    </g>
  );
  const along = (ax: number, ay: number, bx: number, by: number, side: string) => {
    const len = Math.hypot(bx - ax, by - ay);
    const n = Math.round(len / step);
    for (let i = 1; i < n; i++) {
      const t = i / n;
      const x = ax + (bx - ax) * t, y = ay + (by - ay) * t;
      if (i % 10 === 0) items.push(flower(x, y, 6.5, `${side}f${i}`));
      else if (i % 10 === 5) items.push(flower(x, y, 4.2, `${side}s${i}`));
      else items.push(<circle key={`${side}${i}`} cx={x} cy={y} r={1.9} />);
    }
  };
  along(x0, y0, x1, y0, "t"); along(x0, y1, x1, y1, "b");
  along(x0, y0, x0, y1, "l"); along(x1, y0, x1, y1, "r");
  [[x0, y0], [x1, y0], [x0, y1], [x1, y1]].forEach(([x, y], i) => items.push(flower(x, y, 9, `c${i}`)));
  return <g className="emboss" filter={`url(#${id})`}>{items}</g>;
}

export function EmbossFilter({ id }: { id: string }) {
  return (
    <filter id={id} x="-5%" y="-5%" width="110%" height="110%">
      {/* raised letterpress: a light edge top-left, a soft shadow bottom-right */}
      <feOffset in="SourceAlpha" dx="-0.9" dy="-0.9" result="up" />
      <feFlood floodColor="#fffaf2" floodOpacity=".95" />
      <feComposite in2="up" operator="in" result="light" />
      <feOffset in="SourceAlpha" dx="1" dy="1.1" result="down" />
      <feGaussianBlur in="down" stdDeviation=".7" result="downBlur" />
      <feFlood floodColor="#6f6252" floodOpacity=".38" />
      <feComposite in2="downBlur" operator="in" result="shadow" />
      <feMerge>
        <feMergeNode in="shadow" />
        <feMergeNode in="light" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  );
}

export default function Cover() {
  return (
    <div className="card-cover">
      <div className="card-frame">
      <svg viewBox="0 0 540 760" preserveAspectRatio="xMidYMid meet" className="card-svg" aria-hidden>
        <defs>
          <EmbossFilter id="emboss-front" />
          <pattern id="oval-stripes" width="22" height="18" patternUnits="userSpaceOnUse">
            <rect width="22" height="18" fill="#a9b4bb" />
            <path d="M5,0 V18 M7.5,0 V18" stroke="#8f9ba4" strokeWidth=".9" />
            <path d="M16,0 V18" stroke="#98a4ac" strokeWidth=".6" strokeDasharray="2 2.5" />
            <circle cx="11.5" cy="5" r="1" fill="#8d99a2" />
            <circle cx="11.5" cy="14" r=".8" fill="#8d99a2" />
          </pattern>
          <radialGradient id="oval-shade" cx="50%" cy="45%" r="60%">
            <stop offset=".72" stopColor="#000" stopOpacity="0" />
            <stop offset="1" stopColor="#3a3a3a" stopOpacity=".28" />
          </radialGradient>
          <linearGradient id="oval-top" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3f3a33" stopOpacity=".32" />
            <stop offset=".12" stopColor="#3f3a33" stopOpacity="0" />
          </linearGradient>
        </defs>
        <EmbossedBorder id="emboss-front" />

        {/* the oval window */}
        {/* a light rim shows below the cut, the paper's shadow falls inside at the top */}
        <ellipse cx="270" cy="385.6" rx="92.6" ry="128.6" fill="#fbf7ee" />
        <ellipse cx="270" cy="384" rx="92" ry="128" fill="url(#oval-stripes)" />
        <ellipse cx="270" cy="384" rx="92" ry="128" fill="url(#oval-shade)" />
        <ellipse cx="270" cy="384" rx="92" ry="128" fill="url(#oval-top)" />
      </svg>

      <div className="card-title">
        <h1><span className="swash">F</span>elicia Valerin</h1>
        <div className="card-sub">portfolio</div>
      </div>
      <div className="card-hand">
        once upon a<br />line of code
      </div>
      </div>
    </div>
  );
}

export function BackCard() {
  return (
    <div className="card-cover back">
      <div className="card-frame">
      <svg viewBox="0 0 540 760" preserveAspectRatio="xMidYMid meet" className="card-svg" aria-hidden>
        <defs><EmbossFilter id="emboss-back" /></defs>
        <EmbossedBorder id="emboss-back" />
      </svg>
      <div className="back-inner">
        <svg width="70" height="70" className="back-rose" aria-hidden><use href="#fl-rose" width="100%" height="100%" /></svg>
        <div className="card-sub">github.com/feliciavale</div>
      </div>
      </div>
    </div>
  );
}
