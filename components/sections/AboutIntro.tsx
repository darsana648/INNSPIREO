import Image from "next/image";
import Link from "next/link";

import { about } from "@/lib/site";
import Arrow from "@/components/ui/Arrow";
import Reveal from "@/components/ui/Reveal";

/**
 * The reference theme's intro: an offset four-image collage, a large
 * display statement, then a labelled copy block with a text link.
 */
export default function AboutIntro() {
  return (
    <section className="py-20 md:py-24">
      <div className="shell">
        {/* offset collage */}
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
          {about.collage.map((src, i) => (
            // offset lives on a wrapper: .reveal--mask owns `transform` on its
            // own element, so a translate utility there would fight it
            <div key={src} className={i % 2 === 1 ? "md:translate-y-10" : ""}>
              <Reveal delay={i * 120} variant="mask">
                <div className="zoom relative aspect-3/4 w-full">
                  <Image
                    src={src}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 24vw, 46vw"
                    className="object-cover"
                  />
                  <span className="pointer-events-none absolute inset-0 border border-white/10" />
                </div>
              </Reveal>
            </div>
          ))}
        </div>

        {/* display statement */}
        <Reveal className="mt-16 md:mt-20">
          <p className="mx-auto max-w-4xl text-center font-display text-3xl leading-[1.3] font-light text-white md:text-[2.9rem]">
            Innspireo is for every owner who measures hospitality by the moments
            guests remember — and the numbers that follow.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <p className="script mt-6 text-center">For the best memories</p>
        </Reveal>

        {/* two-column copy block */}
        <div className="mt-16 grid gap-12 md:mt-20 md:grid-cols-2 md:gap-20">
          <Reveal>
            <span className="kicker">{about.label}</span>
            <h2 className="mt-6">
              {about.title.map((line, i) => (
                <span key={line} className="block">
                  {i === 1 ? <span className="text-rule">{line}</span> : line}
                </span>
              ))}
            </h2>
          </Reveal>

          <Reveal delay={150}>
            <div className="space-y-5 text-base leading-[1.85] text-body/85">
              {about.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <Link href={about.cta.href} className="link-arrow mt-9">
              {about.cta.label}
              <Arrow />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
