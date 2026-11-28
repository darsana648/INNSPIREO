"use client";

import { useState } from "react";

import { site } from "@/lib/site";
import { jobCategories } from "@/lib/jobs";
import Arrow from "@/components/ui/Arrow";
import { BackendNote, Check, Field, Select, TextArea } from "@/components/ui/Field";

type Key = "name" | "email" | "phone" | "department" | "experience" | "consent";
type Errors = Partial<Record<Key, string>>;

const EXPERIENCE = [
  "No experience yet",
  "Under 1 year",
  "1 – 3 years",
  "3 – 5 years",
  "5 – 10 years",
  "10+ years",
] as const;

const NOTICE = [
  "Immediately available",
  "Within 15 days",
  "30 days",
  "60 days",
  "90 days or more",
] as const;

/**
 * Candidate profile creation.
 *
 * No backend yet, so a valid submission opens the visitor's mail client with
 * everything filled in and asks them to attach a CV — the same interim the
 * contact form uses. Swap `onSubmit` for a POST when an API exists.
 */
export default function CandidateProfileForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();

    const name = get("name");
    const email = get("email");
    const phone = get("phone");
    const department = get("department");
    const experience = get("experience");
    const role = get("role");
    const locations = get("locations");
    const notice = get("notice");
    const about = get("about");
    const consent = d.get("consent");

    const next: Errors = {};
    if (!name) next.name = "Please tell us your name.";
    if (!email) next.email = "An email address is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
      next.email = "That email address does not look right.";
    if (!phone) next.phone = "A phone number is required.";
    if (!department) next.department = "Pick the department you work in.";
    if (!experience) next.experience = "Tell us how much experience you have.";
    if (!consent) next.consent = "We need your permission to hold these details.";

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Department: ${department}`,
      `Experience: ${experience}`,
      role ? `Current role: ${role}` : null,
      locations ? `Preferred locations: ${locations}` : null,
      notice ? `Notice period: ${notice}` : null,
      "",
      about ? `About:\n${about}` : null,
      "",
      "(CV attached.)",
    ]
      .filter((l) => l !== null)
      .join("\n");

    window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(
      `Candidate profile — ${name} (${department})`,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-9">
      <div className="grid gap-9 md:grid-cols-2">
        <Field
          id="name"
          label="Full name"
          autoComplete="name"
          placeholder="As it appears on your passport"
          required
          error={errors.name}
        />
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
          id="phone"
          label="Phone"
          type="tel"
          autoComplete="tel"
          placeholder="+91"
          required
          error={errors.phone}
        />
        <Select
          id="department"
          label="Department"
          options={jobCategories}
          placeholder="Where do you work?"
          required
          error={errors.department}
        />
        <Select
          id="experience"
          label="Experience"
          options={EXPERIENCE}
          placeholder="How long have you worked?"
          required
          error={errors.experience}
        />
        <Field
          id="role"
          label="Current role"
          placeholder="Chef de Partie, Front Office Executive…"
        />
        <Field
          id="locations"
          label="Preferred locations"
          placeholder="Kochi, Bengaluru, Gulf…"
          hint="Separate several with commas."
        />
        <Select id="notice" label="Notice period" options={NOTICE} />
      </div>

      <TextArea
        id="about"
        label="Anything else"
        rows={4}
        placeholder="Sections worked, covers handled, languages, certifications."
      />

      <Check
        id="consent"
        label="I agree to Innspireo holding these details so you can match me to roles. I understand I am never charged a fee."
        error={errors.consent}
      />

      <div className="flex flex-wrap items-center gap-6">
        <button type="submit" className="btn btn--solid">
          <span>Create Profile</span>
          <Arrow />
        </button>
        <p aria-live="polite" className="text-[0.85rem] text-body/70">
          {sent ? "Opening your mail app — please attach your CV before sending." : null}
        </p>
      </div>

      <BackendNote>
        Profiles are not stored on this site yet. Submitting opens an email to{" "}
        {site.contact.email} with your details filled in, so attach your CV
        before you send it.
      </BackendNote>
    </form>
  );
}
