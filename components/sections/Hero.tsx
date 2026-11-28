"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { hero, site } from "@/lib/site";
import Arrow from "@/components/ui/Arrow";
import Marquee from "@/components/ui/Marquee";
import Parallax from "@/components/ui/Parallax";

export default function Hero() {
  const [i, setI] = useState(0);

  // Cycle the service list, as the live site does under its headline.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((n) => (n + 1) % hero.rotating.length), 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative flex min-h-screen flex-col justify-end overflow-hidden">
      {/* backdrop — parallax wrapper, ken-burns push on the photograph itself */}
      <Parallax distance={80} className="absolute inset-0 overflow-hidden">
        <div className="parallax-layer absolute inset-x-0 -top-24 -bottom-24">
          <Image
            src={hero.image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="ken-burns object-cover object-center"
          />
        </div>
      </Parallax>

      {/*
        Scrim is weighted to the left, where the type sits, so the room
        stays visible on the right instead of being flattened by a
        full-frame wash.
      */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/92 via-black/68 to-black/38" />
      {/*
        Vertical pass deepens the top in black, but settles into the page
        colour at the very bottom so the hero meets the next section without
        a visible step.
      */}
      <div className="absolute inset-0 bg-gradient-to-t from-ground-deep via-transparent to-black/45" />

      {/* content */}
      <div className="shell relative z-10 pt-40 pb-14 md:pt-48">
        <div className="max-w-4xl">
          <span className="script block">{hero.script}</span>

          {/* each line rises out of its own clipped track, staggered */}
          <h1 className="mt-4">
            {hero.title.map((line, idx) => (
              <span key={line} className="line-track">
                <span style={{ animationDelay: `${120 + idx * 130}ms` }}>
                  {idx === 1 ? <span className="text-rule">{line}</span> : line}
                </span>
              </span>
            ))}
          </h1>

          {/* rotating service line */}
          <div className="mt-8 flex items-center gap-4">
            <span className="hidden h-px w-14 shrink-0 bg-rule/60 md:block" />
            <p className="text-[0.7rem] tracking-[0.26em] text-gold uppercase md:text-xs">
              <span className="sr-only">
                {hero.lead}: {hero.rotating.join(", ")}
              </span>
              <span key={i} aria-hidden="true" className="inline-block">
                {hero.rotating[i]}
              </span>
            </p>
          </div>

          <p className="mt-6 max-w-xl text-base leading-[1.8] text-body/85 md:text-lg">
            {hero.subtitle}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link href={hero.primaryCta.href} className="btn btn--solid">
              <span>{hero.primaryCta.label}</span>
              <Arrow />
            </Link>
            <Link href={hero.secondaryCta.href} className="btn">
              <span>{hero.secondaryCta.label}</span>
              <Arrow />
            </Link>
          </div>
        </div>

        {/* scroll cue */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-10 bottom-14 hidden flex-col items-center gap-4 lg:flex"
        >
          <span className="vertical-text text-[0.6rem] tracking-[0.34em] text-body/60 uppercase">
            Scroll
          </span>
          <span className="block h-16 w-px overflow-hidden bg-rule/20">
            <span className="cue-line block h-full w-full bg-gold" />
          </span>
        </div>
      </div>

      {/* letter-spaced strip across the base of the banner */}
      <Link
        href={site.jobsPath}
        className="relative z-10 block border-t border-rule/20 bg-black/45 py-5 text-white/70 backdrop-blur-sm transition-colors duration-500 hover:text-gold"
        aria-label="Browse hospitality jobs"
      >
        <Marquee text={hero.marquee} />
      </Link>
    </section>
  );
}
