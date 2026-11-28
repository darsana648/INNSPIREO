import Link from "next/link";

import { accountLinks, quickLinks, site } from "@/lib/site";
import Logo from "@/components/ui/Logo";
import Marquee from "@/components/ui/Marquee";
import Reveal from "@/components/ui/Reveal";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-ground-deep">
      {/* contact columns — the theme's three-column address block */}
      <div className="shell grid gap-12 border-b border-rule/15 py-20 md:grid-cols-3 md:gap-10">
        <Reveal>
          <h6 className="kicker">Contact Us</h6>
          <div className="mt-6 space-y-2 text-[0.95rem]">
            <a
              href={`tel:${site.contact.phoneHref}`}
              className="block transition-colors duration-300 hover:text-gold"
            >
              {site.contact.phone}
            </a>
            <a
              href={`mailto:${site.contact.email}`}
              className="block transition-colors duration-300 hover:text-gold"
            >
              {site.contact.email}
            </a>
          </div>
        </Reveal>

        <Reveal delay={110}>
          <h6 className="kicker">Address</h6>
          <address className="mt-6 space-y-1 text-[0.95rem] not-italic">
            {site.contact.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
        </Reveal>

        <Reveal delay={220}>
          <h6 className="kicker">Opening Hours</h6>
          <dl className="mt-6 space-y-1.5 text-[0.95rem]">
            {site.contact.hours.map((h) => (
              <div key={h.days} className="flex items-baseline">
                <dt className="shrink-0">{h.days}</dt>
                <span className="leader" aria-hidden="true" />
                <dd className="shrink-0 text-white">{h.time}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      {/* letter-spaced strip */}
      <Marquee
        text={site.name}
        className="border-b border-rule/15 py-5 text-body/40"
      />

      {/* logo / links / social */}
      <div className="shell grid gap-12 py-16 md:grid-cols-[1.3fr_1fr_1.1fr_0.8fr] md:gap-10">
        <div>
          <Link href="/" aria-label={`${site.name} — home`}>
            <Logo />
          </Link>
          <p className="mt-6 max-w-sm text-[0.95rem] leading-[1.75] text-body/75">
            {site.tagline}
          </p>
        </div>

        <nav aria-label="Quick links">
          <h6 className="kicker">Quick Links</h6>
          <ul className="mt-6 space-y-2.5 text-[0.95rem]">
            {quickLinks.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  {...(item.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="inline-block transition-colors duration-300 hover:text-gold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Candidates and employers">
          <h6 className="kicker">Candidates &amp; Employers</h6>
          <ul className="mt-6 space-y-2.5 text-[0.95rem]">
            {accountLinks.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="inline-block transition-colors duration-300 hover:text-gold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h6 className="kicker">Follow</h6>
          <ul className="mt-6 space-y-2.5 text-[0.95rem]">
            {site.social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block transition-colors duration-300 hover:text-gold"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* baseline */}
      <div className="shell flex flex-col items-center justify-between gap-4 border-t border-rule/15 py-7 text-[0.68rem] tracking-[0.18em] uppercase md:flex-row">
        <p className="text-body/60">
          &copy; {year} All Rights Reserved by {site.legalName}
        </p>
        <Link
          href="/terms"
          className="text-body/60 transition-colors duration-300 hover:text-gold"
        >
          Terms &amp; Conditions
        </Link>
      </div>
    </footer>
  );
}
