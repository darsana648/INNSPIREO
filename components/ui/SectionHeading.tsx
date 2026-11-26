import Reveal from "./Reveal";

type SectionHeadingProps = {
  kicker?: string;
  script?: string;
  title: readonly string[] | string[];
  align?: "left" | "center";
  className?: string;
};

/**
 * The reference theme's heading stack:
 *   / KICKER
 *   script accent line
 *   UPPERCASE THIN TITLE (one line per array entry)
 */
export default function SectionHeading({
  kicker,
  script,
  title,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={`${centered ? "flex flex-col items-center text-center" : ""} ${className}`}
    >
      {kicker ? (
        <Reveal>
          <span className="kicker">{kicker}</span>
        </Reveal>
      ) : null}

      {script ? (
        <Reveal delay={90}>
          <span className={`script mt-4 block ${centered ? "" : "-ml-1"}`}>{script}</span>
        </Reveal>
      ) : null}

      <Reveal delay={160}>
        <h2 className="mt-3">
          {title.map((line, i) => (
            <span key={line} className="block">
              {/* second line sits in gold, as the theme alternates emphasis */}
              {i === 1 && title.length > 1 ? (
                <span className="text-rule">{line}</span>
              ) : (
                line
              )}
            </span>
          ))}
        </h2>
      </Reveal>
    </div>
  );
}
