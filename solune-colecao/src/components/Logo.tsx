import React from "react";

// Vector redraw of the Solune sun + moon mark.
// `orbit` 0..1: sun and moon travel around the centre and lock into place.
// `draw` 0..1: vertical line and stars appear.
export const LogoMark: React.FC<{
  orbit: number;
  draw: number;
  size?: number;
  style?: React.CSSProperties;
}> = ({ orbit, draw, size = 420, style }) => {
  const a = (1 - orbit) * Math.PI * 1.5; // remaining orbit angle
  const R = (1 - orbit) * 150; // orbit radius shrinks to 0
  const sunDx = -Math.cos(a) * R;
  const sunDy = -Math.sin(a) * R;
  const moonDx = Math.cos(a) * R;
  const moonDy = Math.sin(a) * R;

  const rays = Array.from({ length: 17 }, (_, i) => {
    const ang = ((102 + i * (156 / 16)) * Math.PI) / 180;
    const long = i % 2 === 0;
    const r0 = 84;
    const r1 = long ? 132 : 108;
    const p = Math.min(1, Math.max(0, orbit * 1.6 - 0.6 - Math.abs(i - 8) * 0.02));
    return (
      <line
        key={i}
        x1={528 + Math.cos(ang) * r0}
        y1={560 + Math.sin(ang) * r0}
        x2={528 + Math.cos(ang) * (r0 + (r1 - r0) * p)}
        y2={560 + Math.sin(ang) * (r0 + (r1 - r0) * p)}
        stroke="url(#lgGold)"
        strokeWidth={long ? 2.6 : 1.8}
        strokeLinecap="round"
        opacity={p}
      />
    );
  });

  const star = (cx: number, cy: number, r: number) => {
    const c = r * 0.13;
    return `M${cx},${cy - r} Q${cx + c},${cy - c} ${cx + r},${cy} Q${cx + c},${cy + c} ${cx},${cy + r} Q${cx - c},${cy + c} ${cx - r},${cy} Q${cx - c},${cy - c} ${cx},${cy - r}Z`;
  };
  const sPop = Math.min(1, Math.max(0, draw * 1.4 - 0.4));

  return (
    <svg width={size} height={size * 1.25} viewBox="370 330 340 425" style={style}>
      <defs>
        <linearGradient id="lgGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e6c98e" />
          <stop offset=".45" stopColor="#b08546" />
          <stop offset="1" stopColor="#d7b677" />
        </linearGradient>
        <linearGradient id="lgSilver" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".45" stopColor="#cfcfd1" />
          <stop offset=".6" stopColor="#ffffff" />
          <stop offset="1" stopColor="#a2a2a5" />
        </linearGradient>
        <mask id="lgMoon">
          <rect x="0" y="0" width="1080" height="1920" fill="white" />
          <circle cx={618 + moonDx} cy={552 + moonDy} r="76" fill="black" />
        </mask>
      </defs>
      <line x1="540" y1="560" x2="540" y2={560 - 165 * draw} stroke="#b8904f" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="540" y1="560" x2="540" y2={560 + 165 * draw} stroke="#b8904f" strokeWidth="2.4" strokeLinecap="round" />
      <g transform={`translate(${sunDx} ${sunDy})`}>
        {rays}
        <path d="M 528 488 A 72 72 0 0 0 528 632" stroke="url(#lgGold)" strokeWidth="5" fill="none" strokeLinecap="round" />
      </g>
      <circle cx={590 + moonDx} cy={560 + moonDy} r="86" fill="url(#lgSilver)" mask="url(#lgMoon)" />
      <g opacity={sPop}>
        <path d={star(540, 372, 24 * sPop)} fill="url(#lgGold)" />
        <path d={star(540, 748, 22 * sPop)} fill="url(#lgGold)" />
      </g>
    </svg>
  );
};
