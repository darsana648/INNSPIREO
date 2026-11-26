"use client";

import { useState } from "react";

import { site } from "@/lib/site";
import Arrow from "@/components/ui/Arrow";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

const field =
  "w-full border-0 border-b border-rule/30 bg-transparent px-0 py-4 text-[0.95rem] text-white placeholder:text-body/45 focus:border-gold focus:outline-none transition-colors duration-300";

const labelCls = "block text-[0.66rem] tracking-[0.24em] uppercase text-gold";

/**
 * There is no backend in this project yet, so a valid submission opens the
 * visitor's mail client with the message prefilled. Swap `handleSubmit` for a
 * POST to a route handler or form service when one exists.
 */
export default function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const next: Errors = {};
    if (!name) next.name = "Please tell us your name.";
    if (!email) next.email = "An email address is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
      next.email = "That email address does not look right.";
    if (!message) next.message = "Please add a short message.";

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : null,
      "",
      message,
    ]
      .filter(Boolean)
      .join("\n");

    window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(
      subject || `Enquiry from ${name}`,
    )}&body=${encodeURIComponent(body)}`;

    setSent(true);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-9">
      <div className="grid gap-9 md:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelCls}>
            Your Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            className={field}
            placeholder="Full name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name ? (
            <p id="name-error" className="mt-2 text-xs text-gold">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="email" className={labelCls}>
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className={field}
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email ? (
            <p id="email-error" className="mt-2 text-xs text-gold">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="phone" className={labelCls}>
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className={field}
            placeholder="+91"
          />
        </div>

        <div>
          <label htmlFor="subject" className={labelCls}>
            Subject
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            className={field}
            placeholder="Staffing, launch, training…"
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className={labelCls}>
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          className={`${field} resize-y`}
          placeholder="Tell us about your property, team or launch."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message ? (
          <p id="message-error" className="mt-2 text-xs text-gold">
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-6">
        <button type="submit" className="btn btn--solid">
          <span>Send Enquiry</span>
          <Arrow />
        </button>

        <p aria-live="polite" className="text-[0.85rem] text-body/70">
          {sent ? "Opening your mail app with the message ready to send." : null}
        </p>
      </div>
    </form>
  );
}
