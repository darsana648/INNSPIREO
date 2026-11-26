"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { nav, site } from "@/lib/site";
import Arrow from "@/components/ui/Arrow";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  // Solid background once the hero is behind us.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the overlay on route change.
  useEffect(() => setMenuOpen(false), [pathname]);

  // Lock scroll and allow Escape while the overlay is open.
  useEffect(() => {
    if (!menuOpen) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-rule/15 bg-ground-deep/95 py-4 backdrop-blur-md"
            : "border-b border-transparent py-6 md:py-8"
        }`}
      >
        <div className="shell flex items-center justify-between gap-6">
          {/* logo */}
          <Link
            href="/"
            className="relative z-10 block shrink-0"
            aria-label={`${site.name} — home`}
          >
            <Image
              src={site.logo}
              alt={site.name}
              width={190}
              height={52}
              priority
              className={`w-[132px] transition-all duration-500 md:w-[168px] ${
                scrolled ? "md:w-[148px]" : ""
              }`}
            />
          </Link>

          {/* desktop nav */}
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {nav.map((item) => {
                const active = !item.external && pathname === item.href;
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      {...(item.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      aria-current={active ? "page" : undefined}
                      className={`relative block py-1 text-[0.7rem] tracking-[0.22em] uppercase transition-colors duration-300 after:absolute after:-bottom-0.5 after:left-0 after:h-px after:bg-gold after:transition-all after:duration-400 hover:text-gold ${
                        active
                          ? "text-gold after:w-full"
                          : "text-white after:w-0 hover:after:w-full"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-5">
            {/* header CTA — the reference theme's "Book a table" slot */}
            <Link
              href={site.jobPortal}
              target="_blank"
              rel="noopener noreferrer"
              className="btn hidden !px-7 !py-3.5 xl:inline-flex"
            >
              <span>Find a Job</span>
              <Arrow />
            </Link>

            {/* hamburger */}
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className="group flex size-11 flex-col items-center justify-center gap-[7px] border border-rule/30 transition-colors duration-300 hover:border-gold lg:hidden"
            >
              <span className="h-px w-5 bg-white transition-colors group-hover:bg-gold" />
              <span className="h-px w-5 bg-white transition-colors group-hover:bg-gold" />
              <span className="h-px w-3 bg-white transition-all group-hover:w-5 group-hover:bg-gold" />
            </button>
          </div>
        </div>
      </header>

      {/* fullscreen overlay menu */}
      <div
        className={`fixed inset-0 z-60 bg-ground-deep transition-opacity duration-500 lg:hidden ${
          menuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        hidden={!menuOpen}
      >
        <div className="shell flex h-full flex-col py-6">
          <div className="flex items-center justify-between">
            <Image
              src={site.logo}
              alt={site.name}
              width={168}
              height={46}
              className="w-[132px]"
            />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="relative flex size-11 items-center justify-center border border-rule/30 transition-colors hover:border-gold"
            >
              <span className="absolute h-px w-5 rotate-45 bg-white" />
              <span className="absolute h-px w-5 -rotate-45 bg-white" />
            </button>
          </div>

          <nav aria-label="Mobile" className="mt-14 flex-1 overflow-y-auto">
            <ul className="flex flex-col gap-1">
              {nav.map((item, i) => (
                <li key={item.label} className="border-b border-rule/12">
                  <Link
                    href={item.href}
                    {...(item.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-baseline gap-5 py-5 text-xl tracking-[0.12em] text-white uppercase transition-colors duration-300 hover:text-gold"
                  >
                    <span className="text-[0.6rem] tracking-[0.2em] text-gold">
                      0{i + 1}
                    </span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-12 space-y-3 text-sm">
              <a
                href={`tel:${site.contact.phoneHref}`}
                className="block transition-colors hover:text-gold"
              >
                {site.contact.phone}
              </a>
              <a
                href={`mailto:${site.contact.email}`}
                className="block transition-colors hover:text-gold"
              >
                {site.contact.email}
              </a>
              <p className="pt-2 text-body/70">{site.contact.address}</p>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}
