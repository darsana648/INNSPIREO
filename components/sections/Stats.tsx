import { stats } from "@/lib/site";
import Counter from "@/components/ui/Counter";
import Reveal from "@/components/ui/Reveal";

export default function Stats() {
  return (
    <section className="bg-ground-deep py-20">
      <div className="shell grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 110}
            className="relative text-center md:text-left"
          >
            {/* hairline divider between columns */}
            {i > 0 ? (
              <span className="absolute top-1/2 -left-4 hidden h-16 w-px -translate-y-1/2 bg-rule/20 md:block" />
            ) : null}

            <p className="font-display text-5xl leading-none font-light text-gold md:text-6xl">
              <Counter value={s.value} suffix={s.suffix} />
            </p>
            <p className="mt-4 text-[0.68rem] tracking-[0.26em] text-body/70 uppercase">
              {s.label}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
