import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { site } from "@/lib/site";
import { findJob, formatPosted, jobs } from "@/lib/jobs";
import PageHero from "@/components/sections/PageHero";
import GalleryStrip from "@/components/sections/GalleryStrip";
import Arrow from "@/components/ui/Arrow";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const BANNER = "/images/jobs-banner.webp";

type Params = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return jobs.map((j) => ({ id: j.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const job = findJob(id);
  if (!job) return { title: "Vacancy not found" };

  return {
    title: `${job.title} — ${job.location}`,
    description: job.summary,
    openGraph: { title: `${job.title} — ${job.location}`, description: job.summary },
  };
}

/** Small labelled fact, used for both the role and the employer panels. */
function Fact({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-rule/15 py-4">
      <dt className="text-[0.62rem] tracking-[0.24em] text-body/55 uppercase">
        {term}
      </dt>
      <dd className="mt-2 text-[0.95rem] text-white">{children}</dd>
    </div>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 space-y-4">
      {items.map((item) => (
        <li key={item} className="flex gap-4 text-[0.95rem] leading-[1.8] text-body/85">
          <span aria-hidden="true" className="mt-2.5 block h-px w-5 shrink-0 bg-gold" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default async function JobPage({ params }: Params) {
  const { id } = await params;
  const job = findJob(id);
  if (!job) notFound();

  const related = jobs
    .filter((j) => j.category === job.category && j.id !== job.id)
    .slice(0, 3);

  const applyHref = `mailto:${site.contact.email}?subject=${encodeURIComponent(
    `Application: ${job.title} (${job.location})`,
  )}&body=${encodeURIComponent(
    `I would like to apply for the ${job.title} role in ${job.location}.\n\nName:\nPhone:\nCurrent role:\nNotice period:\n\n(Please attach your CV.)`,
  )}`;

  return (
    <>
      <PageHero
        kicker={job.category}
        script="Vacancy"
        title={[job.title, job.location]}
        intro={job.summary}
        image={BANNER}
        crumb={job.title}
      />

      <section className="py-20 md:py-28">
        <div className="shell grid gap-14 md:grid-cols-[1.15fr_0.85fr] md:gap-20">
          {/* the role ------------------------------------------------- */}
          <div>
            <Reveal>
              <span className="kicker">The Role</span>
              <h2 className="mt-5 text-xl md:text-2xl">What You Will Do</h2>
            </Reveal>
            <Reveal delay={120}>
              <List items={job.responsibilities} />
            </Reveal>

            <Reveal className="mt-14">
              <span className="kicker">Requirements</span>
              <h2 className="mt-5 text-xl md:text-2xl">What We Are Looking For</h2>
            </Reveal>
            <Reveal delay={120}>
              <List items={job.requirements} />
            </Reveal>

            <Reveal delay={200} className="mt-14">
              <div className="flex flex-wrap items-center gap-4">
                <a href={applyHref} className="btn btn--solid">
                  <span>Apply For This Role</span>
                  <Arrow />
                </a>
                <Link href="/candidate/create-profile" className="btn">
                  <span>Create A Profile</span>
                  <Arrow />
                </Link>
              </div>
              <p className="mt-5 text-[0.85rem] text-body/60">
                We never charge a candidate a fee, at any stage.
              </p>
            </Reveal>
          </div>

          {/* at a glance + employer ----------------------------------- */}
          <aside className="md:sticky md:top-32 md:self-start">
            <Reveal>
              <div className="border border-rule/20 p-7 md:p-8">
                <span className="kicker">At A Glance</span>
                <dl className="mt-5">
                  <Fact term="Location">{job.location}</Fact>
                  <Fact term="Contract">{job.type}</Fact>
                  <Fact term="Experience">{job.experience}</Fact>
                  <Fact term="Package">{job.salary}</Fact>
                  <Fact term="Posted">
                    <time dateTime={job.posted}>{formatPosted(job.posted)}</time>
                  </Fact>
                </dl>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="mt-6 border border-rule/20 p-7 md:p-8">
                <span className="kicker">The Employer</span>
                <h3 className="mt-5 text-base md:text-lg">{job.employer.profile}</h3>

                <p className="mt-4 text-[0.95rem] leading-[1.8] text-body/80">
                  {job.employer.about}
                </p>

                <dl className="mt-6">
                  <Fact term="Size">{job.employer.size}</Fact>
                  <Fact term="Location">{job.employer.location}</Fact>
                  <Fact term="Established">{job.employer.established}</Fact>
                </dl>

                <h4 className="mt-7 text-[0.72rem] tracking-[0.2em] text-gold uppercase">
                  What They Offer
                </h4>
                <ul className="mt-4 space-y-3">
                  {job.employer.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex gap-3 text-[0.9rem] leading-[1.7] text-body/80"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 block h-px w-4 shrink-0 bg-rule/60"
                      />
                      {h}
                    </li>
                  ))}
                </ul>

                {/*
                  Employer contact details are deliberately not published.
                  Applications route through us.
                */}
                <p className="mt-7 border-t border-rule/15 pt-5 text-[0.82rem] leading-relaxed text-body/60">
                  The employer is not named until shortlisting, and we do not
                  publish their contact details. Apply through us and we will
                  make the introduction.
                </p>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      {/* related ---------------------------------------------------- */}
      {related.length > 0 ? (
        <section className="bg-ground-deep py-20 md:py-28">
          <div className="shell">
            <SectionHeading
              kicker="Also Open"
              script="More in this field"
              title={["Other Roles In", job.category]}
            />
            <ul className="mt-12 border-t border-rule/20">
              {related.map((r, i) => (
                <Reveal key={r.id} delay={i * 90} as="li">
                  <Link
                    href={`/jobs/${r.id}`}
                    className="group flex flex-wrap items-baseline justify-between gap-4 border-b border-rule/20 py-6"
                  >
                    <span className="text-base text-white transition-colors duration-300 group-hover:text-rule md:text-lg">
                      {r.title}
                    </span>
                    <span className="flex items-center gap-5 text-[0.72rem] tracking-[0.16em] text-body/60 uppercase">
                      {r.location}
                      <Arrow className="text-gold transition-transform duration-500 group-hover:translate-x-1.5" />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </ul>

            <Reveal className="mt-12">
              <Link href="/jobs" className="link-arrow">
                All Vacancies
                <Arrow />
              </Link>
            </Reveal>
          </div>
        </section>
      ) : null}

      <GalleryStrip />
    </>
  );
}
