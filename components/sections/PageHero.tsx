import Image from "next/image";
import Link from "next/link";

import Reveal from "@/components/ui/Reveal";

type PageHeroProps = {
  kicker: string;
  script: string;
  title: readonly string[] | string[];
  intro?: string;
  image: string;
  /** Breadcrumb label for the current page. */
  crumb: string;
};

/** Inner-page banner: shorter than the home banner, same type stack. */
export default function PageHero({
  kicker,
  script,
  title,
  intro,
  image,
  crumb,
}: PageHeroProps) {
  return (
    <section className="relative flex min-h-[70vh] items-end overflow-hidden pt-40 pb-20">
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="ken-burns ken-burns--slow object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ground-deep/92 via-ground-deep/62 to-ground-deep/32" />
        <div className="absolute inset-0 bg-gradient-to-t from-ground via-transparent to-ground-deep/45" />
      </div>

      <div className="shell relative z-10">
        <Reveal>
          <span className="kicker">{kicker}</span>
        </Reveal>

        <Reveal delay={90}>
          <span className="script mt-4 block">{script}</span>
        </Reveal>

        <Reveal delay={170}>
          <h1 className="mt-3 max-w-4xl">
            {title.map((line, i) => (
              <span key={line} className="block">
                {i === 1 ? <span className="text-rule">{line}</span> : line}
              </span>
            ))}
          </h1>
        </Reveal>

        {intro ? (
          <Reveal delay={250}>
            <p className="mt-7 max-w-2xl text-base leading-[1.85] text-body/85 md:text-lg">
              {intro}
            </p>
          </Reveal>
        ) : null}

        <Reveal delay={320}>
          <nav
            aria-label="Breadcrumb"
            className="mt-10 text-[0.66rem] tracking-[0.24em] uppercase"
          >
            <ol className="flex items-center gap-3">
              <li>
                <Link
                  href="/"
                  className="text-body/70 transition-colors duration-300 hover:text-gold"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-rule/50">
                /
              </li>
              <li className="text-gold" aria-current="page">
                {crumb}
              </li>
            </ol>
          </nav>
        </Reveal>
      </div>
    </section>
  );
}
