import { useState } from "react";
// Walk3r mark: two steps leaning forward (client in currentColor, Walk3r in blue)
// with three onion-skin frames behind. Plays a short entrance once on load.
type Props = { className?: string; animate?: boolean; title?: string };

const P1 = { x: 36, y: 70 };
const P2 = { x: 86, y: 54 };
const GHOSTS = [
  { k: 3, a: 0.1 },
  { k: 2, a: 0.2 },
  { k: 1, a: 0.38 },
];

function Step({ x, y, fill, opacity = 1, className }: { x: number; y: number; fill: string; opacity?: number; className?: string }) {
  return (
    <g className={className}>
    <rect
      x={x - 14}
      y={y - 35}
      width={28}
      height={70}
      rx={14}
      fill={fill}
      opacity={opacity}
      transform={`rotate(20 ${x} ${y})`}
    />
    </g>
  );
}

export default function LogoMark({ className = "h-8 w-auto", animate = true, title = "Logo" }: Props) {
  // Replays the walk each time the pointer arrives, so the logo moves instead of just sitting there.
  const [run, setRun] = useState(0);
  return (
    <svg
      key={run}
      onMouseEnter={() => animate && setRun((n) => n + 1)} viewBox="-16 14 130 110" className={`${className} ${animate ? "logo-mark-animate" : ""}`} role="img" aria-label={title}>
      <g className="lm-ghosts">
        {GHOSTS.map(({ k, a }) => (
          <g key={k} className={`lm-ghost lm-ghost-${k}`}>
            <Step x={P1.x - 8.5 * k} y={P1.y + 5 * k} fill="#2563EB" opacity={a * 0.9} />
            <Step x={P2.x - 8.5 * k} y={P2.y + 5 * k} fill="#2563EB" opacity={a} />
          </g>
        ))}
      </g>
      <Step className="lm-step lm-step-1" x={P1.x} y={P1.y} fill="currentColor" />
      <Step className="lm-step lm-step-2" x={P2.x} y={P2.y} fill="#2563EB" />
    </svg>
  );
}
