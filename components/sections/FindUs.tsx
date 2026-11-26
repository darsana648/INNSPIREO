import { site } from "@/lib/site";
import Reveal from "@/components/ui/Reveal";

/** The reference theme's thin "/ FIND US" band directly under the banner. */
export default function FindUs() {
  return (
    <section className="bg-ground-deep">
      <div className="shell grid gap-8 py-12 md:grid-cols-[auto_1fr_auto] md:items-center md:gap-12">
        <Reveal>
          <span className="kicker">Find Us</span>
        </Reveal>

        <Reveal delay={90}>
          <p className="font-display text-xl leading-snug text-white md:text-2xl">
            {site.contact.address}
          </p>
        </Reveal>

        <Reveal delay={180}>
          <a
            href={`tel:${site.contact.phoneHref}`}
            className="block text-base tracking-[0.12em] whitespace-nowrap text-gold transition-colors duration-300 hover:text-white md:text-lg"
          >
            {site.contact.phone}
          </a>
        </Reveal>
      </div>
      <div className="shell">
        <div className="rule" />
      </div>
    </section>
  );
}
