import { ARCH, archPath } from "@/lib/arch";

const f = (n: number) => Number(n.toFixed(2));

/** Points evenly spaced on a circle around the origin. */
function ring(count: number, radius: number, offset = 0) {
  return Array.from({ length: count }, (_, i) => {
    const angle = ((i + offset) / count) * Math.PI * 2;
    return { x: f(Math.cos(angle) * radius), y: f(Math.sin(angle) * radius), turn: f(((i + offset) / count) * 360) };
  });
}

const PETAL = "M0 0C-15 -13 -15 -36 0 -47C15 -36 15 -13 0 0Z";
const LEAF = "M0 0C-13 -20 -11 -46 0 -66C11 -46 13 -20 0 0Z";

/** Gradients, clip paths and flower symbols, defined once and reused by reference. */
export function OrnamentDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f3dfb4" />
          <stop offset="0.35" stopColor="#c2933f" />
          <stop offset="0.6" stopColor="#f0d8a6" />
          <stop offset="1" stopColor="#a87527" />
        </linearGradient>
        <radialGradient id="peony-petal" cx="0.5" cy="1" r="1">
          <stop offset="0" stopColor="#c9736f" />
          <stop offset="0.55" stopColor="#eab6ae" />
          <stop offset="1" stopColor="#fae6e0" />
        </radialGradient>
        <linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9aa27c" />
          <stop offset="1" stopColor="#5f6b4a" />
        </linearGradient>
        <clipPath id="arch" clipPathUnits="objectBoundingBox">
          <path d={archPath()} transform={`scale(${1 / ARCH.width} ${1 / ARCH.height})`} />
        </clipPath>

        {/* Marigold: tint with the CSS variables --m1 (outer), --m2, --m3 (heart). */}
        <symbol id="marigold" viewBox="-50 -50 100 100">
          {[
            { n: 15, r: 36, size: 11.5, fill: "var(--m1, #d9962f)" },
            { n: 12, r: 26, size: 10.5, fill: "var(--m2, #e9b04a)" },
            { n: 9, r: 16, size: 9, fill: "var(--m1, #d9962f)" },
            { n: 6, r: 7.5, size: 6.5, fill: "var(--m2, #e9b04a)" },
          ].map((row, i) => (
            <g key={row.r} fill={row.fill} stroke="var(--m3, #a8651a)" strokeWidth="0.9" strokeOpacity="0.55">
              {ring(row.n, row.r, i / 2).map((p) => (
                <circle key={p.turn} cx={p.x} cy={p.y} r={row.size} />
              ))}
            </g>
          ))}
          <circle r="4" fill="var(--m3, #a8651a)" />
        </symbol>

        <symbol id="peony" viewBox="-52 -52 104 104">
          {[
            { n: 9, scale: 1.05, o: 0.95 },
            { n: 8, scale: 0.84, o: 1 },
            { n: 7, scale: 0.62, o: 1 },
            { n: 5, scale: 0.4, o: 1 },
          ].map((row, i) => (
            <g key={row.scale} opacity={row.o}>
              {ring(row.n, 0, i * 0.37).map((p) => (
                <path
                  key={p.turn}
                  d={PETAL}
                  transform={`rotate(${p.turn}) scale(${f(row.scale * 1.2)} ${row.scale})`}
                  fill="url(#peony-petal)"
                  stroke="#c98079"
                  strokeOpacity="0.35"
                  strokeWidth="0.7"
                />
              ))}
            </g>
          ))}
          {ring(7, 5).map((p) => (
            <circle key={p.turn} cx={p.x} cy={p.y} r="1.5" fill="#d9a548" />
          ))}
        </symbol>

        <symbol id="lotus" viewBox="-60 -62 120 80">
          {[78, -78, 54, -54, 28, -28, 0].map((turn, i) => (
            <path
              key={turn}
              d={PETAL}
              transform={`rotate(${turn}) scale(1.02 ${i < 2 ? 1.02 : 1.16})`}
              fill="url(#peony-petal)"
              stroke="url(#gold)"
              strokeWidth="1.3"
            />
          ))}
          <path d="M-34 5Q0 20 34 5Q0 10 -34 5Z" fill="url(#gold)" />
        </symbol>

        <symbol id="sprig" viewBox="-60 -72 120 80">
          {[-58, -22, 16, 54].map((turn, i) => (
            <g key={turn} transform={`rotate(${turn}) scale(${i % 2 ? 1 : 0.86})`}>
              <path d={LEAF} fill="url(#leaf)" />
              <path d="M0 -4V-58" stroke="#dcd6b0" strokeOpacity="0.55" strokeWidth="1" />
            </g>
          ))}
        </symbol>

        <g id="mandala-petal">
          <path d={PETAL} />
          <path d={PETAL} transform="translate(0 -5) scale(0.55 0.68)" strokeOpacity="0.6" />
          <circle cy="-54" r="2" fill="currentColor" stroke="none" />
        </g>
        <symbol id="mandala" viewBox="-250 -250 500 500" fill="none" stroke="currentColor">
          {[
            { n: 8, y: -22, s: 1.05 },
            { n: 16, y: -70, s: 1.1 },
            { n: 24, y: -122, s: 1.05 },
            { n: 32, y: -176, s: 1.1 },
          ].map((row, i) => (
            <g key={row.n}>
              <circle r={-row.y} />
              <circle r={-row.y - 5} strokeOpacity="0.5" />
              {ring(row.n, 0, i / 2).map((p) => (
                <use key={p.turn} href="#mandala-petal" transform={`rotate(${p.turn}) translate(0 ${row.y}) scale(${row.s})`} />
              ))}
            </g>
          ))}
        </symbol>
      </defs>
    </svg>
  );
}

export function Flower({
  kind = "marigold",
  className,
  style,
}: {
  kind?: "marigold" | "peony" | "lotus" | "sprig";
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg className={className} style={style} aria-hidden="true" viewBox={kind === "lotus" ? "-60 -62 120 80" : kind === "sprig" ? "-60 -72 120 80" : "-50 -50 100 100"}>
      <use
        href={`#${kind}`}
        {...(kind === "lotus"
          ? { x: -60, y: -62, width: 120, height: 80 }
          : kind === "sprig"
            ? { x: -60, y: -72, width: 120, height: 80 }
            : { x: -50, y: -50, width: 100, height: 100 })}
      />
    </svg>
  );
}

/** A corner bouquet of peonies, marigolds and leaves. */
export function Bouquet({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 240 200" aria-hidden="true">
      <use href="#sprig" x="0" y="8" width="130" height="90" transform="rotate(-38 70 90)" />
      <use href="#sprig" x="118" y="4" width="130" height="90" transform="rotate(34 180 80)" />
      <use href="#sprig" x="50" y="112" width="120" height="80" transform="rotate(176 110 150)" />
      <use href="#peony" x="104" y="44" width="106" height="106" />
      <use href="#peony" x="30" y="58" width="116" height="116" />
      <use href="#marigold" x="108" y="118" width="58" height="58" />
      <use href="#marigold" x="92" y="28" width="42" height="42" />
      <use href="#marigold" x="16" y="136" width="36" height="36" />
    </svg>
  );
}

/** One hanging string of marigolds and jasmine, ending in a small bell. */
export function GarlandString({ blossoms, className, style }: { blossoms: number; className?: string; style?: React.CSSProperties }) {
  const step = 30;
  const height = blossoms * step + 34;
  return (
    <svg className={className} style={style} viewBox={`0 0 40 ${height}`} aria-hidden="true">
      <path d={`M20 0V${height - 22}`} stroke="#c2933f" strokeWidth="1.2" />
      {Array.from({ length: blossoms }, (_, i) =>
        i % 4 === 3 ? (
          <g key={i} fill="#fffaf0" stroke="#d9c39a" strokeWidth="0.8">
            {[13, 20, 27].map((x) => (
              <circle key={x} cx={x} cy={i * step + 15} r="5.4" />
            ))}
          </g>
        ) : (
          <use
            key={i}
            href="#marigold"
            x="2"
            y={i * step - 3}
            width="36"
            height="36"
            style={i % 4 === 1 ? ({ "--m1": "#a3283f", "--m2": "#c04a58", "--m3": "#6a1428" } as React.CSSProperties) : undefined}
          />
        ),
      )}
      <path d={`M20 ${height - 28}c-8 3 -7 14 -11 18h22c-4 -4 -3 -15 -11 -18Z`} fill="url(#gold)" />
      <circle cx="20" cy={height - 7} r="3.4" fill="#a87527" />
    </svg>
  );
}

/** Fine-line mandala in the current text colour. */
export function Mandala({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="-250 -250 500 500" aria-hidden="true">
      <use href="#mandala" x="-250" y="-250" width="500" height="500" />
    </svg>
  );
}

/** Two interlocked rings that draw themselves, then catch the light. */
export function WeddingRings({ className }: { className?: string }) {
  const rings = [
    { d: "M50 28a34 34 0 1 1 -0.01 0Z", delay: "0.1s" },
    { d: "M92 28a34 34 0 1 1 -0.01 0Z", delay: "0.5s" },
  ];
  return (
    <svg className={className} viewBox="0 0 142 104" fill="none" aria-hidden="true">
      {rings.map((r) => (
        <g key={r.d} strokeLinecap="round" style={{ "--d": r.delay } as React.CSSProperties}>
          <path d={r.d} pathLength={1} className="arch-trace" stroke="#8f611d" strokeWidth="7" />
          <path d={r.d} pathLength={1} className="arch-trace" stroke="url(#gold)" strokeWidth="5" />
        </g>
      ))}
      {/* The first ring passes back over the second, which links them. */}
      <g className="rise" style={{ "--d": "1.6s" } as React.CSSProperties}>
        <path d="M60.5 29.7A34 34 0 0 1 80.1 46.4" stroke="#8f611d" strokeWidth="7" />
        <path d="M59.5 29.4A34 34 0 0 1 80.6 47.4" stroke="url(#gold)" strokeWidth="5" />
        <path d="M50 26L39 13L44 5H56L61 13Z" fill="#fffdf8" stroke="#a87527" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M39 13H61M46 13L50 26L54 13L50 5Z" stroke="#c9a566" strokeWidth="0.9" strokeLinejoin="round" />
      </g>
      <Sparkle x={62} y={5} size={8} delay="0s" />
      <Sparkle x={122} y={43} size={7} delay="1.5s" />
    </svg>
  );
}

function Sparkle({ x, y, size: s, delay }: { x: number; y: number; size: number; delay: string }) {
  return (
    <path
      className="twinkle"
      style={{ "--d": delay } as React.CSSProperties}
      d={`M${x} ${y - s}Q${x} ${y} ${x + s} ${y}Q${x} ${y} ${x} ${y + s}Q${x} ${y} ${x - s} ${y}Q${x} ${y} ${x} ${y - s}Z`}
      fill="#fff6dc"
      stroke="#d9a548"
      strokeWidth="0.6"
    />
  );
}

/** Maroon wax seal with "With Love" running around a heart. */
export function LoveSeal({ className }: { className?: string }) {
  const wax = ring(72, 53)
    .map((p, i) => {
      const angle = (i / 72) * Math.PI * 2;
      const wobble = 1 + 0.03 * Math.sin(angle * 5) + 0.022 * Math.sin(angle * 8 + 1);
      return `${f(p.x * wobble)} ${f(p.y * wobble)}`;
    })
    .join(" ");
  return (
    <div className={className} role="img" aria-label="With Love ❤️">
      <svg viewBox="-64 -64 128 128" className="drift size-full drop-shadow-[0_10px_14px_rgba(67,9,26,0.4)]" aria-hidden="true">
        <polygon points={wax} fill="#6a1428" stroke="#6a1428" strokeWidth="12" strokeLinejoin="round" />
        <circle r="46" fill="#7d1c33" stroke="#4d0b1e" strokeWidth="1.5" />
        <circle r="24" fill="none" stroke="#e9cf9f" strokeOpacity="0.55" strokeWidth="0.9" />
        <path id="seal-text" d="M0 31A31 31 0 1 1 0.01 31" fill="none" />
        <g className="spin" style={{ "--t": "40s" } as React.CSSProperties}>
          <text fill="#f3dfb4" fontSize="13" style={{ fontFamily: "var(--font-display)" }}>
            <textPath href="#seal-text" textLength="188">
              With Love ✦ With Love ✦
            </textPath>
          </text>
        </g>
        <path d="M0 13C-19 0 -13 -13 -5 -11Q-1 -10 0 -5Q1 -10 5 -11C13 -13 19 0 0 13Z" fill="#f3dfb4" />
      </svg>
    </div>
  );
}
