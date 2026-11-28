import type { Metadata } from "next";

import { candidateSignIn } from "@/lib/site";
import PageHero from "@/components/sections/PageHero";
import CandidateSignInForm from "@/components/sections/CandidateSignInForm";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Candidate Sign In",
  description:
    "Sign in to your Innspireo candidate profile to track applications and keep your details current.",
  robots: { index: false, follow: true },
};

export default function SignInPage() {
  return (
    <>
      <PageHero
        kicker={candidateSignIn.label}
        script={candidateSignIn.script}
        title={candidateSignIn.title}
        intro={candidateSignIn.intro}
        image={candidateSignIn.image}
        crumb="Sign In"
      />

      <section className="py-20 md:py-28">
        <div className="shell">
          <Reveal>
            <div className="mx-auto max-w-xl border border-rule/20 p-7 md:p-12">
              <h2 className="text-xl md:text-2xl">Sign In</h2>
              <p className="mt-4 mb-10 text-[0.95rem] leading-[1.8] text-body/75">
                Use the email address on your candidate profile.
              </p>
              <CandidateSignInForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
