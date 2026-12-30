import Link from "next/link";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { portfolio } from "@/config/portfolio.config";
import { SmokeScene } from "@/components/three/SmokeScene";
import { Icon } from "@/components/ui/Icon";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { LocalClock } from "@/components/ui/LocalClock";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { asset } from "@/lib/site";

export function Hero() {
  const { identity } = portfolio;
  return (
    <section className="mythos" id="intro" aria-label="Introduction">
      <div className="mythos-stage">
        <SmokeScene />
        <p className="display mythos-word" aria-hidden="true">{identity.heroWord}</p>
        <div className="mythos-figure">
          <img src={asset(identity.heroImage)} alt={`Portrait of ${identity.name}`} width={860} height={1147} fetchPriority="high" />
        </div>
        <div className="wrap mythos-copy">
          <div>
            <p className="eyebrow m-0 flex items-center gap-3">
              {identity.availability.open && <span className="pulse" aria-hidden="true" />}
              <span>{identity.availability.label}</span>
            </p>
            <h1 className="serif mt-4 mb-4 text-[clamp(2rem,4.2vw,3.1rem)] uppercase" style={{ fontFamily: "var(--font-serif), serif", fontWeight: 500 }}>
              {identity.tagline}
            </h1>
            <p className="m-0 max-w-md text-sm text-[#d4d4d8]">
              <strong className="text-white">{identity.name}</strong>, {identity.title}. {identity.summary}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <Link href="/work" className="btn btn-cream">
                View work <Icon icon={faArrowRight} size={13} />
              </Link>
              <CopyEmail email={identity.email} />
            </div>
            <div className="mt-3 -ml-2.5">
              <SocialLinks />
            </div>
          </div>
        </div>
      </div>
      <div className="relative z-10 border-t border-white/15 bg-[#08080a]">
        <div className="wrap min0 grid gap-x-8 gap-y-5 py-5 sm:grid-cols-2 lg:grid-cols-[auto_1fr_auto_auto] lg:gap-x-12 lg:items-center">
          <img src={asset(identity.avatar)} alt="" width={64} height={64} className="hidden h-16 w-16 lg:block" />
          <div>
            <p className="eyebrow m-0 mb-1 text-[var(--accent)]">Current focus</p>
            <ul className="m-0 list-none p-0 text-sm">
              {identity.currentFocus.map((focus) => (
                <li key={focus}>{focus}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow m-0 mb-1 text-[var(--accent)]">{identity.city}</p>
            <p className="m-0 text-2xl">
              <LocalClock timezone={identity.timezone} />
            </p>
          </div>
          <div className="min-w-40">
            <p className="eyebrow m-0 mb-1 text-[var(--accent)]">Telemetry</p>
            {portfolio.systemMetrics.slice(0, 2).map((metric) => (
              <p key={metric.label} className="mono m-0 flex justify-between gap-4 text-xs">
                <span className="opacity-70">{metric.label}</span>
                <span>{metric.value}</span>
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
