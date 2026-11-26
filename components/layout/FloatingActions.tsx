"use client";

import { useEffect, useState } from "react";

import { site } from "@/lib/site";

/** WhatsApp shortcut plus a back-to-top button that fades in after a scroll. */
export default function FloatingActions() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col gap-3 md:right-7 md:bottom-7">
      <a
        href={`https://wa.me/${site.contact.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message us on WhatsApp"
        className="flex size-12 items-center justify-center bg-gold text-white transition-colors duration-300 hover:bg-rule"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="size-6" aria-hidden="true">
          <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.92 1.17-.15.2-.3.22-.6.07-.3-.15-1.27-.47-2.42-1.49-.9-.8-1.5-1.79-1.67-2.09-.17-.3-.02-.47.13-.62.15-.15.5-.52.65-.72.15-.2.1-.37.05-.52-.05-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.47s1.07 2.87 1.21 3.07c.15.2 2.05 3.28 5.04 4.47.7.3 1.25.48 1.68.62.71.22 1.35.19 1.86.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
          <path d="M12.04 2C6.6 2 2.17 6.43 2.17 11.87c0 1.74.46 3.44 1.32 4.94L2 22l5.33-1.4c1.44.79 3.06 1.2 4.71 1.2 5.44 0 9.87-4.43 9.87-9.87S17.48 2 12.04 2Zm0 17.98c-1.5 0-2.98-.4-4.26-1.16l-.31-.18-3.16.83.84-3.09-.2-.32a8.06 8.06 0 0 1-1.24-4.31c0-4.47 3.64-8.11 8.12-8.11 4.47 0 8.11 3.64 8.11 8.11 0 4.48-3.64 8.12-8.11 8.12Z" />
        </svg>
      </a>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll to top"
        className={`flex size-12 items-center justify-center border border-rule/40 bg-ground-deep/80 text-white backdrop-blur transition-all duration-400 hover:border-gold hover:text-gold ${
          visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <path d="M8 14V2M3 6.5 8 1.5l5 5" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </button>
    </div>
  );
}
