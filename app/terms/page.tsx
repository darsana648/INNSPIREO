import type { Metadata } from "next";

import { site } from "@/lib/site";
import PageHero from "@/components/sections/PageHero";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and conditions for using the ${site.name} website and services.`,
  robots: { index: false, follow: true },
};

/**
 * Placeholder legal page so the footer link resolves. The live site has its
 * own terms copy — paste it in here before launch.
 */
const sections = [
  {
    h: "Use of this website",
    p: "This website is provided for information about our hospitality management, staffing, training and event services. Content may change without notice.",
  },
  {
    h: "Services",
    p: "Any engagement is governed by the written agreement signed between you and our firm. Nothing on this website constitutes an offer or a binding quotation.",
  },
  {
    h: "Candidates",
    p: "We do not charge candidates any fee at any stage of a placement. If anyone asks you for a payment in our name, please report it to us.",
  },
  {
    h: "Intellectual property",
    p: "All text, images, logos and marks on this website belong to us or our licensors and may not be reproduced without written permission.",
  },
  {
    h: "Contact",
    p: `Questions about these terms can be sent to ${site.contact.email} or ${site.contact.phone}.`,
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        kicker="Legal"
        script="The small print"
        title={["Terms &", "Conditions"]}
        image="/images/about-banner.webp"
        crumb="Terms"
      />

      <section className="py-24 md:py-32">
        <div className="shell max-w-3xl">
          <Reveal>
            <p className="text-[0.95rem] leading-[1.85] text-body/75">
              This is placeholder wording. Replace it with the approved terms for{" "}
              {site.legalName} before the site goes live.
            </p>
          </Reveal>

          <div className="mt-14 space-y-12">
            {sections.map((s, i) => (
              <Reveal key={s.h} delay={i * 90}>
                <article>
                  <span className="kicker">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="mt-4 text-lg md:text-xl">{s.h}</h2>
                  <p className="mt-4 text-[0.95rem] leading-[1.85] text-body/85">
                    {s.p}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
