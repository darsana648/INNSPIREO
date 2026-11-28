"use client";

import Link from "next/link";
import { useState } from "react";

import { site } from "@/lib/site";
import Arrow from "@/components/ui/Arrow";
import { BackendNote, Check, Field } from "@/components/ui/Field";

type Errors = Partial<Record<"email" | "password", string>>;

/**
 * Candidate sign-in.
 *
 * There is no authentication service behind this yet, so a valid submission
 * says so plainly and points at the routes that do work. Faking a signed-in
 * state would be worse than an honest dead end.
 */
export default function CandidateSignInForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [blocked, setBlocked] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") ?? "").trim();
    const password = String(data.get("password") ?? "");

    const next: Errors = {};
    if (!email) next.email = "Enter the email address on your profile.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
      next.email = "That email address does not look right.";
    if (!password) next.password = "Enter your password.";

    setErrors(next);
    setBlocked(Object.keys(next).length === 0);
  };

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-8">
      <Field
        id="email"
        label="Email"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        required
        error={errors.email}
      />

      <Field
        id="password"
        label="Password"
        type="password"
        autoComplete="current-password"
        placeholder="••••••••"
        required
        error={errors.password}
      />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <Check id="remember" label="Keep me signed in on this device" />
        <span className="text-[0.78rem] text-body/55">
          Forgotten your password? Email us and we will sort it.
        </span>
      </div>

      <button type="submit" className="btn btn--solid">
        <span>Sign In</span>
        <Arrow />
      </button>

      <div aria-live="polite">
        {blocked ? (
          <BackendNote>
            Candidate accounts are not live yet — there is no sign-in service
            behind this form. In the meantime,{" "}
            <Link href="/candidate/create-profile" className="text-gold underline">
              create a profile
            </Link>{" "}
            or email{" "}
            <a href={`mailto:${site.contact.email}`} className="text-gold underline">
              {site.contact.email}
            </a>{" "}
            and we will pick it up by hand.
          </BackendNote>
        ) : null}
      </div>

      <p className="text-[0.85rem] text-body/70">
        No profile yet?{" "}
        <Link
          href="/candidate/create-profile"
          className="text-gold transition-colors hover:text-white"
        >
          Create one
        </Link>
        .
      </p>
    </form>
  );
}
