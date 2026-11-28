"use client";

import { useMemo, useState } from "react";

import Link from "next/link";

import { formatPosted, jobCategories, jobs, type JobCategory } from "@/lib/jobs";
import Arrow from "@/components/ui/Arrow";
import Reveal from "@/components/ui/Reveal";

const ALL = "All Roles";

export default function JobBoard() {
  const [active, setActive] = useState<JobCategory | typeof ALL>(ALL);

  // counts come from the listings themselves, so they can never drift
  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const j of jobs) map.set(j.category, (map.get(j.category) ?? 0) + 1);
    return map;
  }, []);

  const shown = useMemo(
    () => (active === ALL ? jobs : jobs.filter((j) => j.category === active)),
    [active],
  );

  const chips: Array<{ label: string; count: number }> = [
    { label: ALL, count: jobs.length },
    ...jobCategories.map((c) => ({ label: c, count: counts.get(c) ?? 0 })),
  ];

  return (
    <div>
      {/* category filter */}
      <Reveal>
        <div
          role="group"
          aria-label="Filter vacancies by category"
          className="flex flex-wrap gap-2.5"
        >
          {chips.map((chip) => {
            const isActive = active === chip.label;
            const empty = chip.count === 0;
            return (
              <button
                key={chip.label}
                type="button"
                disabled={empty}
                aria-pressed={isActive}
                onClick={() => setActive(chip.label as JobCategory | typeof ALL)}
                className={`flex items-center gap-2.5 border px-4 py-2.5 text-[0.62rem] tracking-[0.18em] uppercase transition-colors duration-300 ${
                  isActive
                    ? "border-gold bg-gold text-white"
                    : empty
                      ? "cursor-not-allowed border-rule/12 text-body/30"
                      : "border-rule/30 text-body hover:border-gold hover:text-gold"
                }`}
              >
                {chip.label}
                <span className={isActive ? "text-white/70" : "text-gold/70"}>
                  {chip.count}
                </span>
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* result count */}
      <p aria-live="polite" className="mt-8 text-[0.68rem] tracking-[0.22em] text-body/60 uppercase">
        {shown.length} {shown.length === 1 ? "vacancy" : "vacancies"}
        {active === ALL ? "" : ` in ${active}`}
      </p>

      {/* listings */}
      <ul className="mt-6 border-t border-rule/20">
        {shown.map((job, i) => (
          <Reveal key={job.id} delay={Math.min(i, 6) * 70} as="li">
            <article className="group relative border-b border-rule/20 py-8 transition-colors duration-300 hover:bg-white/[0.02]">
              <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                <div className="md:max-w-2xl">
                  <span className="kicker">{job.category}</span>

                  <h3 className="mt-3 text-lg md:text-xl">
                    <Link
                      href={`/jobs/${job.id}`}
                      className="transition-colors duration-300 group-hover:text-rule"
                    >
                      {/* stretches over the row, so the whole card is clickable */}
                      <span className="absolute inset-0" aria-hidden="true" />
                      {job.title}
                    </Link>
                  </h3>

                  <p className="mt-3 text-[0.95rem] leading-[1.8] text-body/75">
                    {job.summary}
                  </p>

                  <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-2 text-[0.72rem] tracking-[0.14em] uppercase">
                    <div className="flex gap-2">
                      <dt className="text-body/50">Location</dt>
                      <dd className="text-white">{job.location}</dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="text-body/50">Type</dt>
                      <dd className="text-white">{job.type}</dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="text-body/50">Experience</dt>
                      <dd className="text-white">{job.experience}</dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="text-body/50">Posted</dt>
                      <dd className="text-white">
                        <time dateTime={job.posted}>{formatPosted(job.posted)}</time>
                      </dd>
                    </div>
                  </dl>
                </div>

                <span className="btn pointer-events-none shrink-0 !px-7 !py-3.5">
                  <span>View Role</span>
                  <Arrow />
                </span>
              </div>
            </article>
          </Reveal>
        ))}
      </ul>

      {shown.length === 0 ? (
        <p className="py-14 text-center text-[0.95rem] text-body/70">
          Nothing open in this category right now — send your CV and we will be in
          touch when something lands.
        </p>
      ) : null}
    </div>
  );
}
