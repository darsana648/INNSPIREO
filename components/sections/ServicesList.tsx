import Link from "next/link";

import { services, servicesIntro } from "@/lib/site";
import Arrow from "@/components/ui/Arrow";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

/**
 * Services rendered in the reference theme's menu-card idiom: a numbered
 * row, a dotted leader, and the tagline where a price would sit.
 */
export default function ServicesList({
  limit,
  showIntro = true,
}: {
  limit?: number;
  showIntro?: boolean;
}) {
  const list = limit ? services.slice(0, limit) : services;

  return (
    <section className="bg-ground-deep py-24 md:py-32">
      <div className="shell">
        {showIntro ? (
          <div className="grid gap-12 md:grid-cols-2 md:gap-20">
            <SectionHeading
              kicker={servicesIntro.label}
              script={servicesIntro.script}
              title={servicesIntro.title}
            />
            <Reveal delay={200}>
              <p className="text-base leading-[1.85] text-body/85 md:mt-14">
                {servicesIntro.body}
              </p>
            </Reveal>
          </div>
        ) : null}

        <div className={`${showIntro ? "mt-20 md:mt-28" : ""} grid gap-x-20 md:grid-cols-2`}>
          {list.map((s, i) => (
            <Reveal key={s.n} delay={(i % 2) * 110}>
              <article className="group border-b border-rule/15 py-8">
                <div className="flex items-baseline">
                  <span className="mr-5 shrink-0 font-display text-sm text-gold">
                    {s.n}
                  </span>
                  <h3 className="shrink-0 text-base transition-colors duration-400 group-hover:text-rule md:text-lg">
                    {s.title}
                  </h3>
                  <span className="leader" aria-hidden="true" />
                </div>

                <p className="script mt-3 ml-10 text-[1.6rem] leading-none">
                  {s.tagline}
                </p>

                <p className="mt-4 ml-10 text-[0.95rem] leading-[1.8] text-body/75">
                  {s.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        {limit ? (
          <Reveal className="mt-16 flex justify-center">
            <Link href="/services" className="btn">
              <span>All Services</span>
              <Arrow />
            </Link>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
