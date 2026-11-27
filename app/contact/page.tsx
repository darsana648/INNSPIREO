import type { Metadata } from "next";

import { contactPage, site } from "@/lib/site";
import PageHero from "@/components/sections/PageHero";
import ContactForm from "@/components/sections/ContactForm";
import GalleryStrip from "@/components/sections/GalleryStrip";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to Innspire Hospitality Consultants in Kochi about staffing, HR, training, launches, turnaround, branding, franchising or catering.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        kicker={contactPage.label}
        script={contactPage.script}
        title={contactPage.title}
        intro={contactPage.intro}
        image="/images/contact-banner.webp"
        crumb="Contact"
      />

      <section className="py-24 md:py-32">
        <div className="shell grid gap-16 md:grid-cols-[0.85fr_1.15fr] md:gap-20">
          {/* details */}
          <div>
            <SectionHeading
              kicker="Reach Us"
              script="Our details"
              title={["Visit, Call", "Or Write"]}
            />

            <div className="mt-10 space-y-9">
              <Reveal>
                <h6 className="kicker">Address</h6>
                <address className="mt-4 space-y-1 text-[0.95rem] not-italic">
                  {site.contact.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </Reveal>

              <Reveal delay={100}>
                <h6 className="kicker">Phone</h6>
                <a
                  href={`tel:${site.contact.phoneHref}`}
                  className="mt-4 block text-[0.95rem] transition-colors duration-300 hover:text-gold"
                >
                  {site.contact.phone}
                </a>
              </Reveal>

              <Reveal delay={170}>
                <h6 className="kicker">Email</h6>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="mt-4 block text-[0.95rem] transition-colors duration-300 hover:text-gold"
                >
                  {site.contact.email}
                </a>
              </Reveal>

              <Reveal delay={240}>
                <h6 className="kicker">Opening Hours</h6>
                <dl className="mt-4 space-y-1.5 text-[0.95rem]">
                  {site.contact.hours.map((h) => (
                    <div key={h.days} className="flex items-baseline">
                      <dt className="shrink-0">{h.days}</dt>
                      <span className="leader" aria-hidden="true" />
                      <dd className="shrink-0 text-white">{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>

              <Reveal delay={310}>
                <h6 className="kicker">Follow</h6>
                <ul className="mt-4 flex gap-6 text-[0.95rem]">
                  {site.social.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors duration-300 hover:text-gold"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>

          {/* form */}
          <Reveal delay={150}>
            <div className="border border-rule/20 p-7 md:p-12">
              <h2 className="text-xl md:text-2xl">Send an Enquiry</h2>
              <p className="mt-4 mb-10 text-[0.95rem] leading-[1.8] text-body/75">
                Fill in the form and we will come back to you with next steps.
              </p>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* map */}
      <section className="pb-24">
        <div className="shell">
          <Reveal>
            <div className="relative aspect-video w-full border border-rule/20">
              <iframe
                title="Innspireo office location, Kaloor, Kochi"
                src="https://www.google.com/maps?q=Kaloor,+Kochi,+Kerala+682017&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 size-full grayscale-[0.4]"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <GalleryStrip />
    </>
  );
}
