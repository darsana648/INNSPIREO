"use client";

import { useState } from "react";

type Item = { q: string; a: string };

export default function Accordion({ items }: { items: readonly Item[] | Item[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-rule/20 border-y border-rule/20">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q}>
            <h3 className="m-0">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${i}`}
                id={`faq-trigger-${i}`}
                className="group flex w-full items-start justify-between gap-6 py-6 text-left"
              >
                <span
                  className={`text-[0.95rem] leading-relaxed tracking-[0.1em] uppercase transition-colors duration-300 md:text-base ${
                    isOpen ? "text-gold" : "text-white group-hover:text-rule"
                  }`}
                >
                  {item.q}
                </span>

                {/* plus / minus built from two rules */}
                <span className="relative mt-2 block size-3.5 shrink-0">
                  <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-rule" />
                  <span
                    className={`absolute top-0 left-1/2 h-full w-px -translate-x-1/2 bg-rule transition-transform duration-400 ${
                      isOpen ? "scale-y-0" : "scale-y-100"
                    }`}
                  />
                </span>
              </button>
            </h3>

            <div
              id={`faq-panel-${i}`}
              role="region"
              aria-labelledby={`faq-trigger-${i}`}
              hidden={!isOpen}
              className="pr-10 pb-7 text-[0.95rem] leading-[1.75] text-body/85"
            >
              {item.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
