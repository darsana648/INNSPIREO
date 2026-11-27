import Image from "next/image";
import Link from "next/link";

import { recruitment } from "@/lib/site";
import Arrow from "@/components/ui/Arrow";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

/** Split image / copy block with a vertical label down the image edge. */
export default function Recruitment() {
  return (
    <section className="py-24 md:py-32">
      <div className="shell grid items-center gap-14 md:grid-cols-2 md:gap-20">
        <Reveal variant="mask" className="relative">
          <div className="zoom relative aspect-4/5 w-full">
            <Image
              src={recruitment.image}
              alt="Hospitality team at work"
              fill
              sizes="(min-width: 768px) 46vw, 92vw"
              className="object-cover"
            />
            <span className="pointer-events-none absolute inset-5 border border-white/20" />
          </div>

          {/* vertical label, a signature of the reference theme */}
          <span className="vertical-text absolute top-8 -right-5 hidden text-[0.62rem] tracking-[0.34em] text-gold uppercase md:block">
            Talent &mdash; Worldwide
          </span>
        </Reveal>

        <div>
          <SectionHeading
            kicker={recruitment.label}
            script={recruitment.script}
            title={recruitment.title}
          />

          <Reveal delay={240}>
            <div className="mt-8 space-y-5 text-base leading-[1.85] text-body/85">
              {recruitment.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <Link href={recruitment.cta.href} className="btn mt-10">
              <span>{recruitment.cta.label}</span>
              <Arrow />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
