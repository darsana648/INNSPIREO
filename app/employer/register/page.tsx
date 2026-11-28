import type { Metadata } from "next";
import Link from "next/link";

import { employerRegister } from "@/lib/site";
import PageHero from "@/components/sections/PageHero";
import EmployerRegisterForm from "@/components/sections/EmployerRegisterForm";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Register As An Employer",
  description:
    "Register your hotel, resort, restaurant or catering business and we will shortlist screened hospitality and culinary staff for you.",
};

export default function EmployerRegisterPage() {
  return (
    <>
      <PageHero
        kicker={employerRegister.label}
        script={employerRegister.script}
        title={employerRegister.title}
        intro={employerRegister.intro}
        image={employerRegister.image}
        crumb="Employer Registration"
      />

      <section className="py-20 md:py-28">
        <div className="shell grid gap-14 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
          <div className="md:sticky md:top-32 md:self-start">
            <Reveal>
              <span className="kicker">How We Work</span>
              <h2 className="mt-5 text-xl md:text-2xl">What You Get</h2>
            </Reveal>

            <Reveal delay={120}>
              <ul className="mt-8 space-y-5">
                {employerRegister.benefits.map((b) => (
                  <li
                    key={b}
                    className="flex gap-4 text-[0.95rem] leading-[1.8] text-body/85"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2.5 block h-px w-5 shrink-0 bg-gold"
                    />
                    {b}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={220}>
              <p className="mt-10 text-[0.85rem] text-body/65">
                Looking for a job instead?{" "}
                <Link
                  href="/candidate/create-profile"
                  className="text-gold transition-colors hover:text-white"
                >
                  Create a candidate profile
                </Link>
                .
              </p>
            </Reveal>
          </div>

          <Reveal delay={150}>
            <div className="border border-rule/20 p-7 md:p-12">
              <h2 className="text-xl md:text-2xl">Your Property</h2>
              <p className="mt-4 mb-10 text-[0.95rem] leading-[1.8] text-body/75">
                The more you tell us about the operation, the better the
                shortlist.
              </p>
              <EmployerRegisterForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
