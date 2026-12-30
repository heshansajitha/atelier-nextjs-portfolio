const ink = "currentColor";
const hot = "var(--volt)";
const soft = "#8b9097";

const glyphs = {
  code: (
    <>
      <rect x="3" y="5" width="26" height="22" fill={soft} opacity="0.3" />
      <path d="M12 11l-5 5 5 5M20 11l5 5-5 5" fill="none" stroke={ink} strokeWidth="2.6" />
      <path d="M18 9l-4 14" stroke={hot} strokeWidth="2.6" />
    </>
  ),
  atom: (
    <>
      <g fill="none" stroke={soft} strokeWidth="1.8">
        <ellipse cx="16" cy="16" rx="13" ry="5" />
        <ellipse cx="16" cy="16" rx="13" ry="5" transform="rotate(60 16 16)" />
        <ellipse cx="16" cy="16" rx="13" ry="5" transform="rotate(120 16 16)" />
      </g>
      <circle cx="16" cy="16" r="3.6" fill={hot} />
    </>
  ),
  cube: (
    <>
      <path d="M16 3l12 7-12 7-12-7z" fill={hot} />
      <path d="M4 10l12 7v12L4 22z" fill={ink} />
      <path d="M28 10l-12 7v12l12-7z" fill={soft} />
    </>
  ),
  database: (
    <>
      <path d="M5 8v16c0 2.500 5 4.500 11 4.500s11-2 11-4.500V8" fill={soft} opacity="0.55" />
      <ellipse cx="16" cy="8" rx="11" ry="4.500" fill={hot} />
      <path d="M5 16c0 2.500 5 4.500 11 4.500s11-2 11-4.500" fill="none" stroke={ink} strokeWidth="2" />
    </>
  ),
  server: (
    <>
      <rect x="4" y="5" width="24" height="9" fill={ink} />
      <rect x="4" y="18" width="24" height="9" fill={soft} />
      <rect x="7" y="8" width="4" height="3" fill={hot} />
      <rect x="7" y="21" width="4" height="3" fill={hot} />
    </>
  ),
  cloud: (
    <>
      <path d="M9 25a6 6 0 01-1-12 9 9 0 0117-1 6.500 6.500 0 01-1 13z" fill={soft} opacity="0.6" />
      <path d="M18 10l-7 10h5l-2 8 8-11h-5z" fill={hot} />
    </>
  ),
  stream: (
    <>
      <path d="M3 9h18M3 16h26M3 23h14" stroke={soft} strokeWidth="2.4" />
      <circle cx="24" cy="9" r="3.500" fill={hot} />
      <circle cx="20" cy="23" r="3.500" fill={ink} />
    </>
  ),
  shield: (
    <>
      <path d="M16 3l11 4v8c0 7-5 12-11 14C10 27 5 22 5 15V7z" fill={ink} />
      <path d="M16 3l11 4v8c0 7-5 12-11 14z" fill={soft} />
      <path d="M10 15l4 4 8-8" fill="none" stroke={hot} strokeWidth="3" />
    </>
  ),
  chart: (
    <>
      <rect x="4" y="18" width="6" height="10" fill={soft} />
      <rect x="13" y="12" width="6" height="16" fill={ink} />
      <rect x="22" y="5" width="6" height="23" fill={hot} />
    </>
  ),
  ring: (
    <>
      <circle cx="16" cy="16" r="11" fill="none" stroke={soft} strokeWidth="5" />
      <path d="M16 5a11 11 0 0111 11" fill="none" stroke={hot} strokeWidth="5" />
      <circle cx="16" cy="16" r="3.500" fill={ink} />
    </>
  ),
};

const rules: [RegExp, keyof typeof glyphs][] = [
  [/react|next|three|svelte|vue/i, "atom"],
  [/postgres|sql|redis|clickhouse|mongo|drizzle|database/i, "database"],
  [/kubernetes|docker|terraform|storage/i, "cube"],
  [/cloud|worker|edge|aws|serverless/i, "cloud"],
  [/kafka|grpc|queue|stream|nats/i, "stream"],
  [/oauth|security|threat|auth|access/i, "shield"],
  [/telemetry|observab|grafana|prometheus/i, "chart"],
  [/node|rust|go$|java|server/i, "server"],
  [/typescript|javascript|tailwind|css|python|actions|html/i, "code"],
];

export function SkillEmblem({ name }: { name: string }) {
  const kind = rules.find(([pattern]) => pattern.test(name))?.[1] ?? "ring";
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true" className="flex-none">
      {glyphs[kind]}
    </svg>
  );
}
