import type { Service } from "@/types/content";

/**
 * Small, distinct SVG illustrations for each service card.
 * Pure SVG + CSS animation (no JS), decorative only.
 */
export function ServiceArt({ id }: { id: Service["id"] }) {
  switch (id) {
    case "ai":
      return <NetworkArt />;
    case "software":
      return <CodeArt />;
    case "growth":
      return <GrowthArt />;
    case "products":
      return <LayersArt />;
  }
}

function NetworkArt() {
  const nodes = [
    [40, 70], [40, 130], [40, 190],
    [150, 50], [150, 110], [150, 170], [150, 230],
    [260, 90], [260, 150], [260, 210],
    [350, 140],
  ] as const;
  const links: [number, number][] = [
    [0, 3], [0, 4], [1, 4], [1, 5], [2, 5], [2, 6], [0, 5], [1, 3],
    [3, 7], [4, 7], [4, 8], [5, 8], [5, 9], [6, 9], [3, 8],
    [7, 10], [8, 10], [9, 10],
  ];
  return (
    <svg viewBox="0 0 400 280" className="size-full" aria-hidden="true">
      {links.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]}
          stroke="url(#net-g)" strokeWidth="1" opacity="0.55"
        />
      ))}
      {links.slice(0, 6).map(([a, b], i) => (
        <line
          key={`p${i}`}
          x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]}
          stroke="#7dd3fc" strokeWidth="1.5" strokeDasharray="6 194"
          className="animate-dash" style={{ animationDelay: `${i * -0.9}s` }}
        />
      ))}
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={i === 10 ? 9 : 5} fill="#0d1220" stroke={i === 10 ? "#a5b4fc" : "#6366f1"} strokeWidth="1.5" />
          {i === 10 && <circle cx={x} cy={y} r="18" fill="none" stroke="#8b5cf6" strokeOpacity="0.35" />}
        </g>
      ))}
      <defs>
        <linearGradient id="net-g" x1="0" x2="1">
          <stop offset="0" stopColor="#6366f1" />
          <stop offset="1" stopColor="#38bdf8" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function CodeArt() {
  const lines = [
    { x: 30, w: 90, c: "#8b5cf6" }, { x: 50, w: 150, c: "#6366f1" }, { x: 70, w: 110, c: "#38bdf8" },
    { x: 70, w: 170, c: "#475569" }, { x: 50, w: 70, c: "#6366f1" }, { x: 30, w: 40, c: "#8b5cf6" },
    { x: 30, w: 120, c: "#475569" }, { x: 50, w: 90, c: "#38bdf8" },
  ];
  return (
    <svg viewBox="0 0 400 280" className="size-full" aria-hidden="true">
      <rect x="14" y="20" width="300" height="230" rx="12" fill="#0d1220" stroke="rgba(148,163,184,0.2)" />
      <circle cx="34" cy="40" r="4" fill="#475569" />
      <circle cx="48" cy="40" r="4" fill="#475569" />
      <circle cx="62" cy="40" r="4" fill="#475569" />
      {lines.map((l, i) => (
        <rect key={i} x={l.x} y={66 + i * 21} width={l.w} height="7" rx="3.5" fill={l.c} opacity="0.75" />
      ))}
      <rect x="190" y="150" width="2" height="16" fill="#a5b4fc" className="animate-pulse-soft" />
      <rect x="250" y="110" width="132" height="120" rx="12" fill="#111827" stroke="rgba(129,140,248,0.45)" />
      <text x="266" y="140" fill="#a5b4fc" fontFamily="monospace" fontSize="13">{"{ api }"}</text>
      <rect x="266" y="156" width="96" height="6" rx="3" fill="#334155" />
      <rect x="266" y="172" width="70" height="6" rx="3" fill="#334155" />
      <rect x="266" y="196" width="50" height="18" rx="9" fill="#6366f1" opacity="0.8" />
    </svg>
  );
}

function GrowthArt() {
  return (
    <svg viewBox="0 0 400 280" className="size-full" aria-hidden="true">
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1="20" x2="380" y1={60 + i * 50} y2={60 + i * 50} stroke="rgba(148,163,184,0.12)" strokeDasharray="3 6" />
      ))}
      <path d="M20 230 C 90 220, 120 190, 170 170 S 260 120, 300 90 S 360 50, 380 40 L380 250 L20 250 Z" fill="url(#gr-fill)" />
      <path
        d="M20 230 C 90 220, 120 190, 170 170 S 260 120, 300 90 S 360 50, 380 40"
        fill="none" stroke="url(#gr-line)" strokeWidth="2.5" strokeLinecap="round"
      />
      <circle cx="300" cy="90" r="5" fill="#0d1220" stroke="#38bdf8" strokeWidth="2" />
      <circle cx="300" cy="90" r="14" fill="none" stroke="#38bdf8" strokeOpacity="0.3" className="animate-pulse-soft" />
      <circle cx="170" cy="170" r="4" fill="#0d1220" stroke="#8b5cf6" strokeWidth="2" />
      <defs>
        <linearGradient id="gr-line" x1="0" x2="1">
          <stop offset="0" stopColor="#8b5cf6" />
          <stop offset="1" stopColor="#38bdf8" />
        </linearGradient>
        <linearGradient id="gr-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#6366f1" stopOpacity="0.28" />
          <stop offset="1" stopColor="#6366f1" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function LayersArt() {
  return (
    <svg viewBox="0 0 400 280" className="size-full" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(0 ${i * -38})`}>
          <path
            d="M200 200 L330 150 L200 100 L70 150 Z"
            fill={i === 2 ? "rgba(99,102,241,0.22)" : "rgba(17,24,39,0.9)"}
            stroke={i === 2 ? "#a5b4fc" : "rgba(148,163,184,0.3)"}
            strokeWidth="1.2"
            transform="translate(0 40)"
          />
        </g>
      ))}
      <path d="M200 64 L200 26" stroke="#38bdf8" strokeDasharray="3 4" />
      <circle cx="200" cy="22" r="4" fill="#38bdf8" className="animate-pulse-soft" />
    </svg>
  );
}
