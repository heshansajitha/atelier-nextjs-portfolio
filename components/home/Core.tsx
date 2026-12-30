import { portfolio } from "@/config/portfolio.config";
import { theme } from "@/config/theme.config";
import { CoreScene } from "@/components/three/CoreScene";

export function Core() {
  const metrics = portfolio.systemMetrics;
  if (!metrics.length) return null;
  const accent = theme.presets[theme.preset]?.core ?? "#4c7a2c";
  const half = Math.ceil(metrics.length / 2);
  return (
    <section className="reactor" id="runtime" style={{ "--accent": "var(--core)" } as React.CSSProperties}>
      <p className="display reactor-word" aria-hidden="true">Runtime</p>
      <div className="wrap section relative">
        <div data-reveal>
          <p className="eyebrow m-0 text-[var(--core)]">04 / Production numbers</p>
          <h2 className="m-0 mt-2 text-[clamp(1.9rem,4.5vw,3.25rem)] font-bold uppercase">Runtime core</h2>
        </div>
        <div className="min0 mt-4 grid grid-cols-2 items-center gap-x-5 gap-y-6 lg:grid-cols-[1fr_2.4fr_1fr]">
          <div className="order-1 col-span-2 lg:order-2 lg:col-span-1">
            <CoreScene accent={accent} />
          </div>
          {[metrics.slice(0, half), metrics.slice(half)].map((column, side) => (
            <dl key={side} className={`m-0 grid content-center gap-8 ${side === 0 ? "order-2 lg:order-1" : "order-3 text-right"}`}>
              {column.map((metric) => (
                <div key={metric.label} data-reveal>
                  <dt className="serif text-[clamp(2.2rem,5vw,3.75rem)] leading-none text-[var(--core)]">{metric.value}</dt>
                  <dd className="m-0 mt-2 border-t border-[#17210f]/25 pt-2">
                    <strong className="block text-sm">{metric.label}</strong>
                    <span className="text-xs opacity-75">{metric.detail}</span>
                  </dd>
                </div>
              ))}
            </dl>
          ))}
        </div>
      </div>
    </section>
  );
}
