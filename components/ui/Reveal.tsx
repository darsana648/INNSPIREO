"use client";

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** Stagger in ms, applied as a transition-delay. */
  delay?: number;
  className?: string;
  as?: ElementType;
  /**
   * "up"   — fade and rise (default, for text)
   * "mask" — wipe upward with the image counter-scaling (for photography)
   */
  variant?: "up" | "mask";
};

/**
 * Entrance animation on scroll. Reveals once, then stops observing.
 *
 * Reliability matters more than the effect here: a reveal that never fires
 * leaves a hole in the page, because the hidden state is genuinely invisible.
 * So this
 *   - triggers on `threshold: 0` rather than a fraction of the element, which
 *     a tall block may never reach cleanly,
 *   - shows anything already at or near the fold on mount, without waiting
 *     for a scroll event,
 *   - and falls back to visible whenever the observer is unavailable.
 *
 * A <noscript> rule in the layout covers the no-JavaScript case.
 */
export default function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
  variant = "up",
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setShown(true);
      return;
    }

    // Already on screen when we mounted — show it now rather than waiting.
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95 && rect.bottom > 0) {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShown(true);
            observer.disconnect();
          }
        }
      },
      // any pixel crossing into the viewport, minus a small bottom inset so
      // the animation starts just after the element appears
      { threshold: 0, rootMargin: "0px 0px -10% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${variant === "mask" ? "reveal--mask" : ""} ${
        shown ? "is-in" : ""
      } ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
