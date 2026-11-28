import type { Metadata } from "next";

import { jobsPage, site } from "@/lib/site";
import { jobs } from "@/lib/jobs";
import PageHero from "@/components/sections/PageHero";
import JobBoard from "@/components/sections/JobBoard";
import GalleryStrip from "@/components/sections/GalleryStrip";
import Arrow from "@/components/ui/Arrow";
import Counter from "@/components/ui/Counter";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Hospitality & Culinary Jobs",
  description:
    "Permanent hospitality and culinary vacancies with hotels, resorts and fine-dining brands in India and abroad. We never charge candidates a fee.",
};

/** Counters derived from the live listings so they stay honest. */
const boardStats = [
  { value: jobs.length, suffix: "", label: "Open Roles" },
  {
    value: new Set(jobs.map((j) => j.location.split(",").pop()?.trim())).size,
    suffix: "",
    label: "Locations",
  },
  { value: new Set(jobs.map((j) => j.category)).size, suffix: "", label: "Departments" },
  { value: 0, suffix: "", label: "Candidate Fees" },
];

export default function JobsPage() {
  return (
    <>
      <PageHero
        kicker={jobsPage.label}
        script={jobsPage.script}
        title={jobsPage.title}
        intro={jobsPage.intro}
        image={jobsPage.image}
        crumb="Find Job"
      />

      {/* figures ------------------------------------------------------- */}
      <section className="bg-ground-deep py-20">
        <div className="shell grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-4">
          {boardStats.map((s, i) => (
            <Reveal key={s.label} delay={i * 110} className="relative text-center md:text-left">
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

      {/* the board ----------------------------------------------------- */}
      <section className="py-24 md:py-32">
        <div className="shell">
          <SectionHeading
            kicker="Current Openings"
            script="Browse roles"
            title={["Vacancies Across", "Hotels & Kitchens"]}
          />
          <div className="mt-14">
            <JobBoard />
          </div>
        </div>
      </section>

      {/* no-fee promise ------------------------------------------------ */}
      <section className="bg-ground-deep py-24 md:py-32">
        <div className="shell grid gap-12 md:grid-cols-2 md:gap-20">
          <SectionHeading
            kicker={jobsPage.promise.label}
            script={jobsPage.promise.script}
            title={jobsPage.promise.title}
          />
          <Reveal delay={180}>
            <div className="border border-rule/25 p-8 md:p-12">
              <p className="text-base leading-[1.85] text-body/85">
                {jobsPage.promise.body}
              </p>
              <a
                href={`mailto:${site.contact.email}`}
                className="link-arrow mt-8"
              >
                Report a request for money
                <Arrow />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* how it works -------------------------------------------------- */}
      <section className="py-24 md:py-32">
        <div className="shell">
          <SectionHeading
            kicker="How It Works"
            script="Four steps"
            title={["From CV", "To First Shift"]}
            align="center"
          />

          <ol className="mt-20 grid gap-10 md:grid-cols-4 md:gap-8">
            {jobsPage.steps.map((step, i) => (
              <Reveal key={step.n} delay={i * 120} as="li">
                <div className="relative h-full border-t border-rule/25 pt-7">
                  <span className="font-display text-4xl leading-none font-light text-gold">
                    {step.n}
                  </span>
                  <h3 className="mt-5 text-base">{step.title}</h3>
                  <p className="mt-4 text-[0.95rem] leading-[1.8] text-body/75">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* open application --------------------------------------------- */}
      <section className="bg-ground-deep py-24 md:py-32">
        <div className="shell text-center">
          <Reveal>
            <span className="kicker justify-center">Open Application</span>
          </Reveal>
          <Reveal delay={90}>
            <h2 className="mt-5">
              {jobsPage.cta.title.map((l, i) => (
                <span key={l} className="block">
                  {i === 1 ? <span className="text-rule">{l}</span> : l}
                </span>
              ))}
            </h2>
          </Reveal>
          <Reveal delay={170}>
            <p className="mx-auto mt-7 max-w-xl text-base leading-[1.85] text-body/85">
              {jobsPage.cta.body}
            </p>
          </Reveal>
          <Reveal delay={250} className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href={`mailto:${site.contact.email}?subject=${encodeURIComponent("Open application — CV attached")}`}
              className="btn btn--solid"
            >
              <span>Send Your CV</span>
              <Arrow />
            </a>
            <a href={`tel:${site.contact.phoneHref}`} className="btn">
              <span>{site.contact.phone}</span>
              <Arrow />
            </a>
          </Reveal>
        </div>
      </section>

      <GalleryStrip />
    </>
  );
}
