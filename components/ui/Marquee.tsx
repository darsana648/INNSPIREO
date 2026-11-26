type MarqueeProps = {
  text: string;
  className?: string;
};

/**
 * Infinite horizontal text strip, in the style of the reference theme's
 * letter-spaced banner line. The track repeats the phrase and translates
 * -50%, so the loop is seamless.
 */
export default function Marquee({ text, className = "" }: MarqueeProps) {
  const run = (keyPrefix: string) =>
    Array.from({ length: 6 }, (_, i) => (
      <span
        key={`${keyPrefix}-${i}`}
        className="flex items-center whitespace-nowrap text-[0.7rem] tracking-[0.42em] uppercase md:text-xs"
      >
        {text}
        <span className="mx-8 text-gold md:mx-12" aria-hidden="true">
          &#10022;
        </span>
      </span>
    ));

  return (
    <div className={`overflow-hidden ${className}`} aria-hidden="true">
      <div className="marquee-track">
        {run("a")}
        {run("b")}
      </div>
    </div>
  );
}
