/*
 * A container ship seen from directly above, bow up (viewBox 120 × 660).
 * Forecastle with breakwater and mooring gear, fourteen 40-ft bays of
 * containers ten across (a few stacks open to the hatch covers), lashing
 * bridges between bays, the accommodation block with bridge wings, the
 * funnel and the stern mooring deck. Curvature shading over the hull.
 * `shadow` draws the same outline only, for the shadow on the water.
 */
const COLOURS = ['#7a2e2a', '#8c3b2f', '#1f3d5a', '#2b5d7c', '#5f6b6e', '#c9cfd0', '#a8531f', '#c08a2e', '#355e4c', '#6a3a5c', '#b9332c', '#244c6e', '#d6d9d4', '#8e8f86', '#2f4f6f', '#9a4a2a'];

const shadeHex = (hex, k) => {
  const n = parseInt(hex.slice(1), 16);
  const c = (v) => Math.max(0, Math.min(255, Math.round(v * k)));
  return `rgb(${c(n >> 16)},${c((n >> 8) & 255)},${c(n & 255)})`;
};

function rand(seed) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

const HULL = 'M60 2 C78 10 104 60 110 130 L112 600 C112 630 104 652 92 656 L28 656 C16 652 8 630 8 600 L10 130 C16 60 42 10 60 2 Z';
const DECK = 'M60 8 C76 16 100 64 106 132 L108 598 C108 624 101 646 90 650 L30 650 C19 646 12 624 12 598 L14 132 C20 64 44 16 60 8 Z';

const BAYS = (() => {
  const r = rand(2026);
  const out = [];
  for (let b = 0; b < 14; b++) {
    const y = 126 + b * 28;
    for (let c = 0; c < 10; c++) {
      const x = 14.4 + c * 9.15;
      const open = r() < 0.05;
      const fill = shadeHex(COLOURS[Math.floor(r() * COLOURS.length)], 0.75 + r() * 0.35);
      out.push({ x, y, open, fill });
    }
  }
  return out;
})();

export function VesselTop({ shadow = false, className = '' }) {
  if (shadow) {
    return (
      <svg className={className} viewBox="0 0 120 660" aria-hidden="true">
        <path d={HULL} fill="#000" />
      </svg>
    );
  }
  return (
    <svg className={className} viewBox="0 0 120 660" aria-hidden="true">
      <defs>
        <linearGradient id="vt-curve" x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.5" />
          <stop offset="0.14" stopColor="#000" stopOpacity="0.05" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.05" />
          <stop offset="0.86" stopColor="#000" stopOpacity="0.05" />
          <stop offset="1" stopColor="#000" stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id="vt-sun" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.14" />
          <stop offset="0.6" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <pattern id="vt-rib" width="1.6" height="4" patternUnits="userSpaceOnUse">
          <rect width="0.5" height="4" fill="#000" fillOpacity="0.16" />
        </pattern>
        <clipPath id="vt-deck">
          <path d={DECK} />
        </clipPath>
      </defs>

      {/* hull and bulwark */}
      <path d={HULL} fill="#1b2226" />
      <path d={HULL} fill="none" stroke="#cfd6d8" strokeWidth="1.6" strokeOpacity="0.85" />
      <path d={DECK} fill="#3a4644" />

      <g clipPath="url(#vt-deck)">
        {/* forecastle */}
        <path d="M14 100 L106 100 L106 122 L14 122 Z" fill="#46524f" />
        <path d="M22 96 L60 66 L98 96" fill="none" stroke="#e6eaea" strokeWidth="2.6" strokeLinejoin="round" />
        <rect x="40" y="36" width="9" height="12" rx="2" fill="#2a3233" />
        <rect x="71" y="36" width="9" height="12" rx="2" fill="#2a3233" />
        <circle cx="44.5" cy="58" r="3.4" fill="#8f979a" />
        <circle cx="75.5" cy="58" r="3.4" fill="#8f979a" />
        <rect x="58.5" y="18" width="3" height="16" rx="1.5" fill="#d9dedf" />
        <path d="M30 108 h12 M78 108 h12" stroke="#c9a23a" strokeWidth="1.4" />

        {/* container bays */}
        {BAYS.map((c, i) =>
          c.open ? (
            <rect key={i} x={c.x} y={c.y} width="8.55" height="24" fill="#59615f" />
          ) : (
            <g key={i}>
              <rect x={c.x} y={c.y} width="8.55" height="24" fill={c.fill} />
              <rect x={c.x} y={c.y} width="8.55" height="24" fill="url(#vt-rib)" />
              <rect x={c.x} y={c.y} width="8.55" height="1.4" fill="#fff" fillOpacity="0.22" />
              <rect x={c.x} y={c.y + 22.6} width="8.55" height="1.4" fill="#000" fillOpacity="0.25" />
            </g>
          ),
        )}
        {/* lashing bridges */}
        {Array.from({ length: 15 }, (_, b) => (
          <rect key={b} x="12" y={124 + b * 28} width="96" height="2" fill="#7d8786" fillOpacity="0.8" />
        ))}

        {/* accommodation block and bridge wings */}
        <rect x="6" y="524" width="108" height="6" rx="1" fill="#e9edee" />
        <rect x="20" y="528" width="80" height="62" rx="2" fill="#f1f3f3" />
        <rect x="20" y="528" width="80" height="2.4" fill="#1d2a33" />
        <rect x="28" y="540" width="64" height="14" rx="1.5" fill="#dfe4e5" />
        <rect x="34" y="560" width="22" height="10" rx="1" fill="#cfd5d6" />
        <rect x="64" y="560" width="22" height="10" rx="1" fill="#cfd5d6" />
        <path d="M60 536 v12 M54 542 h12" stroke="#6b7476" strokeWidth="1.2" />
        <circle cx="60" cy="580" r="3" fill="#c9cfd1" />

        {/* funnel */}
        <rect x="44" y="598" width="32" height="26" rx="5" fill="#22282c" />
        <rect x="44" y="604" width="32" height="5" fill="#d9dedf" />
        <ellipse cx="60" cy="616" rx="9" ry="4.5" fill="#0f1416" />

        {/* stern mooring deck */}
        <circle cx="34" cy="638" r="3.6" fill="#8f979a" />
        <circle cx="86" cy="638" r="3.6" fill="#8f979a" />
        <rect x="50" y="640" width="20" height="5" rx="1.5" fill="#2a3233" />

        {/* curvature and sun */}
        <rect x="0" y="0" width="120" height="660" fill="url(#vt-curve)" />
        <rect x="0" y="0" width="120" height="660" fill="url(#vt-sun)" />
      </g>
    </svg>
  );
}
