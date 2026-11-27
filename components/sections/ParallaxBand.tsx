import Image from "next/image";
import Link from "next/link";

import { cta } from "@/lib/site";
import Arrow from "@/components/ui/Arrow";
import Parallax from "@/components/ui/Parallax";
import Reveal from "@/components/ui/Reveal";

/** Full-width image band with an overlaid statement, as in the reference theme. */
export default function ParallaxBand() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden py-28">
      <Parallax distance={110} className="absolute inset-0 overflow-hidden">
        <div className="parallax-layer absolute inset-x-0 -top-28 -bottom-28">
          <Image
            src={cta.image}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      </Parallax>
      <div className="absolute inset-0 bg-ground-deep/68" />
      <div className="absolute inset-0 bg-gradient-to-t from-ground via-transparent to-ground" />

      <div className="shell relative z-10 text-center">
        <Reveal>
          <span className="kicker justify-center">{cta.label}</span>
        </Reveal>

        <Reveal delay={90}>
          <p className="script mt-5">{cta.script}</p>
        </Reveal>

        <Reveal delay={170}>
          <h2 className="mt-3">
            {cta.title.map((line, i) => (
              <span key={line} className="block">
                {i === 1 ? <span className="text-rule">{line}</span> : line}
              </span>
            ))}
          </h2>
        </Reveal>

        <Reveal delay={250}>
          <blockquote className="mx-auto mt-10 max-w-3xl font-display text-2xl leading-[1.45] font-light text-white italic md:text-3xl">
            &ldquo;{cta.quote}&rdquo;
          </blockquote>
        </Reveal>

        <Reveal delay={330}>
          <p className="mt-6 text-[0.95rem] text-body/75">{cta.body}</p>
        </Reveal>

        <Reveal delay={400} className="mt-10 flex justify-center">
          <Link href={cta.button.href} className="btn btn--solid">
            <span>{cta.button.label}</span>
            <Arrow />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
