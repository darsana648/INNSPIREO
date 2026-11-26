import Image from "next/image";

import { testimonials, testimonialsIntro } from "@/lib/site";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Testimonials() {
  return (
    <section className="bg-ground-deep py-24 md:py-32">
      <div className="shell">
        <SectionHeading
          kicker={testimonialsIntro.label}
          script={testimonialsIntro.script}
          title={testimonialsIntro.title}
          align="center"
        />

        <div className="mt-20 grid gap-12 md:grid-cols-3 md:gap-10">
          {testimonials.map((t, i) => (
            <Reveal key={t.name + t.role} delay={i * 140}>
              <figure className="flex h-full flex-col items-center text-center">
                {/* arch-topped portrait */}
                <div className="relative size-24 overflow-hidden rounded-t-full border border-rule/35">
                  <Image
                    src={t.image}
                    alt=""
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>

                <span
                  className="mt-6 font-display text-5xl leading-none text-gold"
                  aria-hidden="true"
                >
                  &ldquo;
                </span>

                <blockquote className="mt-2 font-display text-xl leading-[1.55] font-light text-white italic">
                  {t.quote}
                </blockquote>

                <figcaption className="mt-7">
                  <span className="block text-[0.72rem] tracking-[0.24em] text-white uppercase">
                    {t.name}
                  </span>
                  <span className="mt-2 block text-[0.72rem] tracking-[0.18em] text-gold">
                    {t.role}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
