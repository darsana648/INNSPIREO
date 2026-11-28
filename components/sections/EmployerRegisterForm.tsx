"use client";

import { useState } from "react";

import { employerRegister, site } from "@/lib/site";
import { jobCategories } from "@/lib/jobs";
import Arrow from "@/components/ui/Arrow";
import { BackendNote, Check, Field, Select, TextArea } from "@/components/ui/Field";

type Key =
  | "company"
  | "contact"
  | "email"
  | "phone"
  | "propertyType"
  | "location"
  | "consent";
type Errors = Partial<Record<Key, string>>;

const TIMELINE = [
  "Hiring now",
  "Within a month",
  "Within three months",
  "Pre-opening — date set",
  "Planning ahead",
] as const;

/**
 * Employer registration. No backend yet, so a valid submission opens a
 * prefilled email, as the other forms do. Swap `onSubmit` for a POST when
 * there is somewhere to send it.
 */
export default function EmployerRegisterForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();

    const company = get("company");
    const contact = get("contact");
    const jobTitle = get("jobTitle");
    const email = get("email");
    const phone = get("phone");
    const propertyType = get("propertyType");
    const location = get("location");
    const size = get("size");
    const department = get("department");
    const roles = get("roles");
    const timeline = get("timeline");
    const consent = d.get("consent");

    const next: Errors = {};
    if (!company) next.company = "Tell us the property or company name.";
    if (!contact) next.contact = "Who should we speak to?";
    if (!email) next.email = "A work email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
      next.email = "That email address does not look right.";
    if (!phone) next.phone = "A phone number is required.";
    if (!propertyType) next.propertyType = "Pick the type of property.";
    if (!location) next.location = "Where is the property?";
    if (!consent) next.consent = "We need your permission to hold these details.";

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const body = [
      `Property / company: ${company}`,
      `Contact: ${contact}${jobTitle ? ` (${jobTitle})` : ""}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Property type: ${propertyType}`,
      `Location: ${location}`,
      size ? `Size: ${size}` : null,
      department ? `Main department: ${department}` : null,
      timeline ? `Timeline: ${timeline}` : null,
      "",
      roles ? `Roles to fill:\n${roles}` : null,
    ]
      .filter((l) => l !== null)
      .join("\n");

    window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(
      `Employer registration — ${company}`,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-9">
      <div className="grid gap-9 md:grid-cols-2">
        <Field
          id="company"
          label="Property or company"
          autoComplete="organization"
          placeholder="Trading name"
          required
          error={errors.company}
        />
        <Field
          id="contact"
          label="Contact name"
          autoComplete="name"
          placeholder="Who we should speak to"
          required
          error={errors.contact}
        />
        <Field
          id="jobTitle"
          label="Their role"
          autoComplete="organization-title"
          placeholder="GM, HR Manager, Owner…"
        />
        <Field
          id="email"
          label="Work email"
          type="email"
          autoComplete="email"
          placeholder="name@property.com"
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
          id="propertyType"
          label="Property type"
          options={employerRegister.propertyTypes}
          placeholder="What kind of operation?"
          required
          error={errors.propertyType}
        />
        <Field
          id="location"
          label="Location"
          placeholder="City, state or country"
          required
          error={errors.location}
        />
        <Field
          id="size"
          label="Size"
          placeholder="Rooms, covers or outlets"
          hint="Whichever fits your operation."
        />
        <Select
          id="department"
          label="Main department hiring"
          options={jobCategories}
          placeholder="Where is the gap?"
        />
        <Select id="timeline" label="Timeline" options={TIMELINE} />
      </div>

      <TextArea
        id="roles"
        label="Roles to fill"
        rows={4}
        placeholder="List the positions and headcount — e.g. 2 x Chef de Partie, 1 x Restaurant Manager, 6 x Steward."
      />

      <Check
        id="consent"
        label="I agree to Innspireo holding these details so you can contact me about hiring."
        error={errors.consent}
      />

      <div className="flex flex-wrap items-center gap-6">
        <button type="submit" className="btn btn--solid">
          <span>Register</span>
          <Arrow />
        </button>
        <p aria-live="polite" className="text-[0.85rem] text-body/70">
          {sent ? "Opening your mail app with the details ready to send." : null}
        </p>
      </div>

      <BackendNote>
        Registrations are not stored on this site yet. Submitting opens an
        email to {site.contact.email} with everything filled in.
      </BackendNote>
    </form>
  );
}
