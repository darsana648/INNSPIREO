import Image from "next/image";
import Link from "next/link";

import { tiles } from "@/lib/site";
import Arrow from "@/components/ui/Arrow";
import Reveal from "@/components/ui/Reveal";

/** Three linked image tiles, as the reference theme uses for menu / wine / cocktails. */
export default function Tiles() {
  return (
    <section className="pb-24 md:pb-32">
      <div className="shell grid gap-5 md:grid-cols-3">
        {tiles.map((tile, i) => (
          <Reveal key={tile.title} delay={i * 130} variant="mask">
            <Link
              href={tile.href}
              className="group zoom relative block aspect-4/5 w-full overflow-hidden"
            >
              <Image
                src={tile.image}
                alt=""
                fill
                sizes="(min-width: 768px) 32vw, 92vw"
                className="object-cover"
              />
              <span className="absolute inset-0 bg-ground-deep/55 transition-colors duration-500 group-hover:bg-ground-deep/35" />
              <span className="pointer-events-none absolute inset-4 border border-white/25" />

              <span className="absolute inset-x-0 bottom-0 p-8">
                <span className="script block text-[1.9rem] leading-none">
                  {tile.kicker}
                </span>
                <span className="mt-3 flex items-center gap-3 text-sm tracking-[0.2em] text-white uppercase">
                  {tile.title}
                  <Arrow className="transition-transform duration-500 group-hover:translate-x-1.5" />
                </span>
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
