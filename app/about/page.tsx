import type { Metadata } from "next";
import Image from "next/image";

import { aboutPage, stats } from "@/lib/site";
import PageHero from "@/components/sections/PageHero";
import ParallaxBand from "@/components/sections/ParallaxBand";
import Testimonials from "@/components/sections/Testimonials";
import GalleryStrip from "@/components/sections/GalleryStrip";
import Counter from "@/components/ui/Counter";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "About — Hospitality Industry Experts in Kochi",
  description:
    "Innspireo is a 360-degree hospitality solutions provider in Kochi, Kerala, with nearly three decades of experience across hotels, restaurants, catering and events.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker={aboutPage.label}
        script={aboutPage.script}
        title={aboutPage.title}
        intro={aboutPage.intro[0]}
        image="/images/about-banner.webp"
        crumb="About Us"
      />

      {/* key services ----------------------------------------------- */}
      <section className="py-24 md:py-32">
        <div className="shell grid gap-14 md:grid-cols-[0.9fr_1.1fr] md:gap-20">
          <div className="md:sticky md:top-32 md:self-start">
            <SectionHeading
              kicker="Key Services & Reasons"
              script="What we do"
              title={["Everything You Need", "Under One Roof"]}
            />
            <Reveal variant="mask" delay={200} className="mt-10">
              <div className="zoom relative aspect-3/4 w-full">
                <Image
                  src={aboutPage.portrait}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 40vw, 92vw"
                  className="object-cover"
                />
                <span className="pointer-events-none absolute inset-4 border border-white/20" />
              </div>
            </Reveal>
          </div>

          <ol className="divide-y divide-rule/15 border-y border-rule/15">
            {aboutPage.keyServices.map((s, i) => (
              <Reveal key={s} delay={i * 70} as="li">
                <div className="group flex items-baseline py-6">
                  <span className="mr-6 shrink-0 font-display text-sm text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="shrink-0 text-[0.95rem] transition-colors duration-400 group-hover:text-rule md:text-base">
                    {s}
                  </h3>
                  <span className="leader" aria-hidden="true" />
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* mission / vision -------------------------------------------- */}
      <section className="bg-ground-deep py-24 md:py-32">
        <div className="shell grid gap-12 md:grid-cols-2 md:gap-20">
          {[aboutPage.mission, aboutPage.vision].map((block, i) => (
            <Reveal key={block.title} delay={i * 150}>
              <article className="relative h-full border border-rule/20 p-9 md:p-12">
                <span className="kicker">0{i + 1}</span>
                <h3 className="mt-5">{block.title}</h3>
                <p className="mt-5 text-[0.95rem] leading-[1.85] text-body/85">
                  {block.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* figures */}
        <div className="shell mt-20 grid grid-cols-2 gap-x-8 gap-y-12 md:mt-28 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 110} className="text-center">
              <p className="font-display text-5xl leading-none font-light text-gold md:text-6xl">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-4 text-[0.68rem] tracking-[0.26em] text-body/70 uppercase">
                {s.label}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* team --------------------------------------------------------- */}
      <section className="py-24 md:py-32">
        <div className="shell">
          <SectionHeading
            kicker={aboutPage.team.label}
            script={aboutPage.team.script}
            title={aboutPage.team.title}
            align="center"
          />

          <Reveal delay={220}>
            <p className="mx-auto mt-7 max-w-2xl text-center text-base leading-[1.85] text-body/85">
              {aboutPage.team.body}
            </p>
          </Reveal>

          <div className="mt-20 flex flex-wrap justify-center gap-12">
            {aboutPage.team.members.map((m, i) => (
              <Reveal key={m.name} delay={i * 140}>
                <figure className="group w-full max-w-sm">
                  <div className="zoom relative aspect-3/4 w-full">
                    <Image
                      src={m.image}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 24rem, 92vw"
                      className="object-cover"
                    />
                    <span className="pointer-events-none absolute inset-4 border border-white/20" />
                  </div>

                  <figcaption className="mt-7 text-center">
                    <h3 className="text-lg">{m.name}</h3>
                    <p className="mt-3 text-[0.72rem] tracking-[0.2em] text-gold uppercase">
                      {m.role}
                    </p>
                    <p className="mt-4 text-[0.95rem] leading-[1.8] text-body/75">
                      {m.bio}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ParallaxBand />
      <Testimonials />
      <GalleryStrip />
    </>
  );
}
