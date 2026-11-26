import { site } from "@/lib/site";

/**
 * Typographic wordmark, set in the site's own display face.
 *
 * The brand has an existing logo file; this stands in for it so the build
 * carries no client asset. Drop the real mark in and swap this component
 * for an <Image> when it is available.
 */
export default function Logo({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      {/* arch glyph, echoing the arch motif used across the imagery */}
      <svg
        viewBox="0 0 28 32"
        width="22"
        height="25"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M2 31V14a12 12 0 0 1 24 0v17"
          stroke="currentColor"
          strokeWidth="1.4"
          className="text-gold"
        />
        <path
          d="M8 31V15a6 6 0 0 1 12 0v16"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.5"
          className="text-rule"
        />
        <circle cx="14" cy="14" r="2.2" className="fill-gold" />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-light tracking-[0.3em] text-white uppercase ${
            compact ? "text-sm" : "text-base md:text-lg"
          }`}
        >
          {site.name}
        </span>
        {!compact ? (
          <span className="mt-1.5 text-[0.46rem] tracking-[0.34em] text-gold uppercase md:text-[0.52rem]">
            Hospitality Management
          </span>
        ) : null}
      </span>
    </span>
  );
}
