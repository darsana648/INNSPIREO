import type { Metadata } from "next";
import Link from "next/link";

import { candidateProfile } from "@/lib/site";
import PageHero from "@/components/sections/PageHero";
import CandidateProfileForm from "@/components/sections/CandidateProfileForm";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Create Your Candidate Profile",
  description:
    "Create a profile and we will match you against hospitality and culinary roles in India and abroad. We never charge a candidate a fee.",
};

export default function CreateProfilePage() {
  return (
    <>
      <PageHero
        kicker={candidateProfile.label}
        script={candidateProfile.script}
        title={candidateProfile.title}
        intro={candidateProfile.intro}
        image={candidateProfile.image}
        crumb="Create Profile"
      />

      <section className="py-20 md:py-28">
        <div className="shell grid gap-14 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
          <div className="md:sticky md:top-32 md:self-start">
            <Reveal>
              <span className="kicker">Why Bother</span>
              <h2 className="mt-5 text-xl md:text-2xl">What A Profile Gets You</h2>
            </Reveal>

            <Reveal delay={120}>
              <ul className="mt-8 space-y-5">
                {candidateProfile.benefits.map((b) => (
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
                Already have a profile?{" "}
                <Link
                  href="/candidate/sign-in"
                  className="text-gold transition-colors hover:text-white"
                >
                  Sign in
                </Link>
                .
              </p>
            </Reveal>
          </div>

          <Reveal delay={150}>
            <div className="border border-rule/20 p-7 md:p-12">
              <h2 className="text-xl md:text-2xl">Your Details</h2>
              <p className="mt-4 mb-10 text-[0.95rem] leading-[1.8] text-body/75">
                Takes a couple of minutes. Everything except the last two
                fields is required.
              </p>
              <CandidateProfileForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
