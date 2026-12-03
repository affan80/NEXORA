/** Generative specimen plate for a Lab entry: monochrome line work with one ice element. Decorative. */
export function LabArt({ i }: { i: number }) {
  const v = i % 6;
  const ice = "var(--ice)";
  const s = { fill: "none", stroke: "currentColor", strokeWidth: 1 } as const;
  return (
    <svg viewBox="0 0 400 300" aria-hidden="true" className="h-full w-full text-fg" preserveAspectRatio="xMidYMid slice">
      {/* plate grid */}
      <g opacity="0.08">{Array.from({ length: 9 }, (_, k) => <line key={k} x1={k * 50} y1="0" x2={k * 50} y2="300" {...s} />)}{Array.from({ length: 7 }, (_, k) => <line key={`h${k}`} x1="0" y1={k * 50} x2="400" y2={k * 50} {...s} />)}</g>
      {v === 0 && (
        <g>
          {Array.from({ length: 48 }, (_, k) => <circle key={k} cx={50 + (k % 8) * 43} cy={45 + Math.floor(k / 8) * 43} r={1.5 + ((k * 7) % 9) * 0.7} fill="currentColor" opacity={0.25 + ((k * 13) % 7) / 10} />)}
          <circle cx={50 + 5 * 43} cy={45 + 2 * 43} r="9" fill={ice} />
        </g>
      )}
      {v === 1 && (
        <g>
          {[0, 1, 2, 3, 4, 5, 6].map((k) => <circle key={k} cx="200" cy="150" r={18 + k * 21} {...s} opacity={1 - k * 0.12} />)}
          <path d="M200 150 L338 96" stroke={ice} strokeWidth="1.5" /><circle cx="338" cy="96" r="4" fill={ice} />
        </g>
      )}
      {v === 2 && (
        <g>
          {Array.from({ length: 10 }, (_, k) => <path key={k} d={`M0 ${40 + k * 24} C 120 ${k * 24 - 10}, 260 ${80 + k * 24}, 400 ${40 + k * 24}`} {...s} opacity="0.7" />)}
          <path d="M0 136 C 120 86, 260 176, 400 136" stroke={ice} strokeWidth="1.6" fill="none" />
        </g>
      )}
      {v === 3 && (
        <g>
          {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={46 + k * 54} y={250 - (k + 1) * 32} width="34" height={(k + 1) * 32} {...s} />)}
          <rect x={46 + 5 * 54} y={250 - 6 * 32} width="34" height={6 * 32} fill={ice} opacity="0.85" />
          <line x1="30" y1="250" x2="370" y2="250" {...s} />
        </g>
      )}
      {v === 4 && (
        <g>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <line key={k} x1={k * 57} y1="0" x2={400 - k * 57} y2="300" {...s} opacity="0.6" />)}
          <circle cx="200" cy="150" r="6" fill={ice} /><circle cx="200" cy="150" r="22" stroke={ice} fill="none" />
        </g>
      )}
      {v === 5 && (
        <g>
          {[0, 1, 2, 3].map((k) => <rect key={k} x={60 + k * 26} y={50 + k * 22} width="210" height="140" {...s} opacity={0.4 + k * 0.2} />)}
          <rect x={60 + 3 * 26} y={50 + 3 * 22} width="210" height="140" stroke={ice} fill="none" strokeWidth="1.5" />
        </g>
      )}
    </svg>
  );
}
