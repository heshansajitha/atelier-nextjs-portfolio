import Link from "next/link";
import { faRobot, faRss, faSitemap } from "@fortawesome/free-solid-svg-icons";
import { portfolio } from "@/config/portfolio.config";
import { seo } from "@/config/seo.config";
import { Icon } from "@/components/ui/Icon";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { FooterActions } from "@/components/shell/FooterActions";
import { asset, type NavItem } from "@/lib/site";

export function Footer({ items }: { items: NavItem[] }) {
  const { identity } = portfolio;
  const utilities = [
    { href: "/rss.xml", label: "RSS", icon: faRss, show: portfolio.features.enableWriting },
    { href: "/llms.txt", label: "llms.txt", icon: faRobot, show: seo.llms.enabled },
    { href: "/sitemap.xml", label: "Sitemap", icon: faSitemap, show: true },
  ].filter((entry) => entry.show);

  return (
    <footer className="site-footer deck">
      <div className="wrap section !pb-10">
        <div className="flex items-end gap-4 sm:gap-7" data-reveal>
          <h2 className="title-xl !text-[clamp(2.8rem,11vw,8rem)]">Let&rsquo;s talk.</h2>
          <span className="mb-1 h-[clamp(2.2rem,8vw,6rem)] w-[clamp(2.2rem,8vw,6rem)] flex-none bg-[var(--accent)]" aria-hidden="true" />
        </div>
        <p className="spaced mt-4 mb-10">Bring a hard systems problem</p>
        <div className="min0 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <h3 className="m-0 border-b border-current/40 pb-2 text-sm font-bold">Email</h3>
            <a className="textlink mt-3 inline-block break-all" href={`mailto:${identity.email}`}>{identity.email}</a>
            <div className="mt-4">
              <CopyEmail email={identity.email} className="btn btn-accent" />
            </div>
          </div>
          <div>
            <h3 className="m-0 border-b border-current/40 pb-2 text-sm font-bold">Elsewhere</h3>
            <p className="mb-2">{identity.city}</p>
            <SocialLinks />
          </div>
          <nav aria-label="Footer">
            <h3 className="m-0 border-b border-current/40 pb-2 text-sm font-bold">Routes</h3>
            <ul className="m-0 mt-3 grid list-none grid-cols-2 gap-1 p-0">
              {[...items, { href: "/contact", label: "Contact" }, ...(portfolio.features.enableUses && portfolio.uses.length ? [{ href: "/uses", label: "Uses" }] : [])].map((item) => (
                <li key={item.href}>
                  <Link className="navlink !px-0" href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-current/25 pt-5">
          <p className="mono m-0 text-xs opacity-80">&copy; {new Date().getFullYear()} {identity.name}</p>
          <div className="flex items-center gap-1 text-[#a1a1aa]">
            {utilities.map((entry) => (
              <a key={entry.href} className="iconbtn !h-8 !w-8" href={asset(entry.href)} aria-label={entry.label} title={entry.label}>
                <Icon icon={entry.icon} size={16} />
              </a>
            ))}
            <FooterActions />
          </div>
        </div>
      </div>
    </footer>
  );
}
