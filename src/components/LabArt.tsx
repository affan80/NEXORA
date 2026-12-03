/** Generative thumbnail for a Lab entry. Purely decorative; seeded by index. */
export function LabArt({ i }: { i: number }) {
  const v = i % 6;
  const dots = Array.from({ length: 48 }, (_, k) => k);
  return (
    <svg viewBox="0 0 400 300" aria-hidden="true" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="300" fill={["#121826", "#44516f", "#1b2233", "#d8d3c6", "#121826", "#e8ebf0"][v]} />
      <g className="text-paper" style={{ color: v === 1 || v === 3 || v === 5 ? "#121826" : "#e8ebf0" }}>
        {v === 0 && dots.map((k) => <circle key={k} cx={30 + (k % 8) * 48} cy={30 + Math.floor(k / 8) * 48} r={3 + ((k * 7) % 9)} fill="currentColor" opacity={0.3 + ((k * 13) % 7) / 10} />)}
        {v === 1 && [0, 1, 2, 3, 4, 5, 6].map((k) => <circle key={k} cx="200" cy="150" r={20 + k * 22} fill="none" stroke="currentColor" strokeWidth="2" opacity={1 - k * 0.1} />)}
        {v === 2 && [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => <path key={k} d={`M0 ${30 + k * 26} C 120 ${k * 26 - 20}, 260 ${70 + k * 26}, 400 ${30 + k * 26}`} fill="none" stroke="currentColor" strokeWidth="2" opacity="0.8" />)}
        {v === 3 && [0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={30 + k * 56} y={250 - (k + 1) * 36} width="40" height={(k + 1) * 36} fill="currentColor" opacity={0.25 + k * 0.13} />)}
        {v === 4 && [0, 1, 2, 3, 4, 5, 6, 7].map((k) => <line key={k} x1={k * 55} y1="0" x2={400 - k * 55} y2="300" stroke="currentColor" strokeWidth="2" opacity="0.7" />)}
        {v === 5 && [0, 1, 2, 3].map((k) => <rect key={k} x={40 + k * 28} y={40 + k * 24} width={220} height={150} fill="none" stroke="currentColor" strokeWidth="2.5" />)}
      </g>
    </svg>
  );
}
