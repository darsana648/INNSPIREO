import Image from "next/image";

import { gallery, site } from "@/lib/site";
import Reveal from "@/components/ui/Reveal";

/** Five-image strip, the reference theme's "connect with us" row. */
export default function GalleryStrip() {
  const instagram = site.social.find((s) => s.label === "Instagram");

  return (
    <section className="pb-6">
      <Reveal className="shell flex flex-col items-center pb-12 text-center">
        <span className="kicker">Connect With Us</span>
        {instagram ? (
          <a
            href={instagram.href}
            target="_blank"
            rel="noopener noreferrer"
            className="script mt-4 transition-colors duration-300 hover:text-white"
          >
            @innspire.hospitality
          </a>
        ) : null}
      </Reveal>

      <div className="grid grid-cols-2 gap-1 md:grid-cols-5">
        {gallery.map((src, i) => (
          <Reveal key={src} delay={i * 90} variant="mask">
            <a
              href={instagram?.href ?? "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="zoom group relative block aspect-square w-full"
              aria-label="View on Instagram"
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="(min-width: 768px) 20vw, 50vw"
                className="object-cover"
              />
              <span className="absolute inset-0 bg-ground-deep/35 transition-opacity duration-500 group-hover:opacity-0" />
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
