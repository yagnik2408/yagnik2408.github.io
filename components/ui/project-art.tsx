import type { Visual } from "@/constants/projects";

function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a * 1664525 + 1013904223) % 4294967296;
    return a / 4294967296;
  };
}

/** Generated line-art cover for a project: gold geometry on an obsidian field. Decorative only. */
export function ProjectArt({ visual, seed = 1 }: { visual: Visual; seed?: number }) {
  const r = seeded(seed * 97 + 13);
  const W = 480, H = 300;
  const gold = "#d6c39c";
  let body: React.ReactNode = null;

  if (visual === "grid") {
    const cells: React.ReactNode[] = [];
    for (let x = 0; x < 16; x++) for (let y = 0; y < 7; y++) {
      const on = r() > 0.42;
      cells.push(<rect key={`${x}-${y}`} x={30 + x * 27} y={50 + y * 31} width={21} height={24} rx={3} fill={on ? gold : "none"} fillOpacity={on ? 0.15 + r() * 0.5 : 0} stroke={gold} strokeOpacity={0.3} />);
    }
    body = <g>{cells}</g>;
  } else if (visual === "network") {
    const pts = Array.from({ length: 24 }, () => [40 + r() * 400, 30 + r() * 240] as const);
    const lines: React.ReactNode[] = [];
    pts.forEach((a, i) => pts.forEach((b, j) => {
      if (j > i && Math.hypot(a[0] - b[0], a[1] - b[1]) < 120) lines.push(<line key={`${i}-${j}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={gold} strokeOpacity={0.35} />);
    }));
    body = <g>{lines}{pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={i % 5 === 0 ? 6 : 3.2} fill={i % 5 === 0 ? gold : "#f5f3ee"} />)}</g>;
  } else if (visual === "torus") {
    body = <g fill="none" stroke={gold}>{Array.from({ length: 16 }, (_, i) => <ellipse key={i} cx={240} cy={150} rx={150 - i * 5} ry={34 + i * 6} transform={`rotate(${i * 11 - 20} 240 150)`} strokeOpacity={0.15 + i * 0.04} />)}</g>;
  } else if (visual === "scatter") {
    const cs = [[150, 120], [300, 90], [250, 210]];
    body = <g>{Array.from({ length: 130 }, (_, i) => { const c = cs[i % 3]; return <circle key={i} cx={c[0] + (r() + r() - 1) * 90} cy={c[1] + (r() + r() - 1) * 60} r={2.4} fill={i % 3 === 0 ? gold : i % 3 === 1 ? "#f5f3ee" : "#a7a7a7"} fillOpacity={0.85} />; })}</g>;
  } else if (visual === "faces") {
    body = <g fill="none" stroke={gold} strokeOpacity={0.55}><ellipse cx={240} cy={150} rx={80} ry={105} />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${160 + i * 2} ${95 + i * 14} Q240 ${70 + i * 18} ${320 - i * 2} ${95 + i * 14}`} strokeOpacity={0.3} />)}<line x1={120} y1={150} x2={360} y2={150} stroke="#f5f3ee" strokeOpacity={0.7} /></g>;
  } else {
    body = <g fill="none" stroke={gold}>{[40, 78, 116].map((rad, i) => <ellipse key={rad} cx={240} cy={150} rx={rad * 1.5} ry={rad} transform={`rotate(${i * 38 - 30} 240 150)`} strokeOpacity={0.6 - i * 0.12} />)}<circle cx={240} cy={150} r={11} fill={gold} stroke="none" /></g>;
  }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full" role="presentation" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id={`g${seed}`} cx="50%" cy="45%" r="75%">
          <stop offset="0" stopColor="#24221e" />
          <stop offset="1" stopColor="#101113" />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#g${seed})`} />
      {body}
    </svg>
  );
}
