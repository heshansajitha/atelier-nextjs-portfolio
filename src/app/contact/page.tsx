import type { Metadata } from "next";
import { portfolio } from "@/config/portfolio.config";
import { ContactForm } from "@/components/contact/ContactForm";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { LocalClock } from "@/components/ui/LocalClock";
import { PageHero } from "@/components/ui/PageHero";
import { SocialLinks } from "@/components/ui/SocialLinks";

export const metadata: Metadata = { title: "Contact", alternates: { canonical: "/contact" } };

export default function ContactPage() {
  const { identity, contact } = portfolio;
  return (
    <>
      <PageHero page="06" kicker="Start a conversation" title="Contact" image="/images/skyline.jpg" />
      <div className="wrap section min0 grid gap-12 lg:grid-cols-2">
        <div className="grid content-start gap-6">
          <div>
            <h2 className="m-0 border-b border-[var(--line)] pb-2 text-base font-bold">Email</h2>
            <p className="break-all"><a className="textlink" href={`mailto:${identity.email}`}>{identity.email}</a></p>
            <CopyEmail email={identity.email} className="btn btn-ink" />
          </div>
          <div>
            <h2 className="m-0 border-b border-[var(--line)] pb-2 text-base font-bold">Local time in {identity.city}</h2>
            <p className="my-2 text-4xl"><LocalClock timezone={identity.timezone} /></p>
            <p className="m-0 text-sm text-[var(--muted)]">{identity.timezone}</p>
          </div>
          <div>
            <h2 className="m-0 border-b border-[var(--line)] pb-2 text-base font-bold">Direct</h2>
            <SocialLinks />
          </div>
        </div>
        <ContactForm email={identity.email} contact={contact} />
      </div>
    </>
  );
}
