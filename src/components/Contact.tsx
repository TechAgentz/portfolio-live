"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { site, type SiteSettings } from "@/data/site";
import { sectionDefaults, type SectionHeadingData } from "@/data/sections";
import { Icon } from "./Icons";

const budgets = ["< $10k", "$10k–25k", "$25k–50k", "$50k+"];

export default function Contact({
  settings = site as SiteSettings,
  heading = sectionDefaults.contact,
}: {
  settings?: SiteSettings;
  heading?: SectionHeadingData;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [budget, setBudget] = useState(budgets[1]);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const restarted = useRef(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    // Simulated submit — wire to an API route or form service when ready.
    await new Promise((r) => setTimeout(r, 1400));
    setStatus("done");
  }

  // The control that was pressed is gone after each swap, so move focus to the
  // confirmation, or back to the first field of a fresh form.
  useEffect(() => {
    if (status === "done") doneRef.current?.focus();
    if (status === "idle" && restarted.current) {
      restarted.current = false;
      document.getElementById("name")?.focus();
    }
  }, [status]);

  return (
    <section id="contact" className="section bg-surface">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-5">
          {/* Focus target for "Start a similar project" in a case study. */}
          <h2 tabIndex={-1} className="t-h2">
            {heading.title}
          </h2>
          {heading.kicker && (
            <p className="mt-5 text-[1.0625rem] font-semibold">
              {heading.kicker}
            </p>
          )}
          {heading.subtitle && (
            <p className="t-lead text-muted">{heading.subtitle}</p>
          )}

          <address className="mt-8 flex flex-col items-start not-italic lg:mt-10">
            {settings.email && (
              <a
                href={`mailto:${settings.email}`}
                className="link max-w-full text-xl [overflow-wrap:anywhere]"
              >
                {settings.email}
              </a>
            )}
            {settings.phone && (
              <a
                href={`tel:${settings.phone.replace(/\s/g, "")}`}
                className="link text-xl"
              >
                {settings.phone}
              </a>
            )}
            {settings.location && (
              <span className="mt-3 text-muted">{settings.location}</span>
            )}
          </address>
        </div>

        <div className="lg:col-span-6 lg:col-start-7 lg:min-h-[36rem]">
          {status === "done" ? (
            <div role="status">
              <h3 ref={doneRef} tabIndex={-1} className="t-h2">
                Message sent!
              </h3>
              <p className="t-lead mt-4 text-muted">
                Thanks for reaching out. A member of our team will get back to
                you within one business day.
              </p>
              <button
                type="button"
                onClick={() => {
                  restarted.current = true;
                  setStatus("idle");
                }}
                className="button button-line mt-8"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-6 sm:grid-cols-2">
              <Field
                label="Full name"
                name="name"
                autoComplete="name"
                placeholder="Jane Cooper"
                required
              />
              <Field
                label="Email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="jane@company.com"
                required
              />
              <div className="sm:col-span-2">
                <Field
                  label="Company"
                  name="company"
                  autoComplete="organization"
                  placeholder="Acme Inc."
                />
              </div>

              <fieldset className="min-w-0 sm:col-span-2">
                <legend className="mb-2 font-semibold">Project budget</legend>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {budgets.map((b) => (
                    <label key={b} className="relative block">
                      <input
                        type="radio"
                        name="budget"
                        value={b}
                        checked={budget === b}
                        onChange={() => setBudget(b)}
                        className="sr-only"
                      />
                      <span className="choice" data-checked={budget === b}>
                        {budget === b && (
                          <Icon.check
                            width={16}
                            height={16}
                            strokeWidth={2.5}
                            aria-hidden
                          />
                        )}
                        {b}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="sm:col-span-2">
                <label htmlFor="message" className="mb-2 block font-semibold">
                  How can we help? <Required />
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell us about your project, goals, and timeline…"
                  className="field resize-y"
                />
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="button button-solid w-full sm:w-auto"
                >
                  {status === "sending" ? (
                    <>
                      <span
                        aria-hidden
                        className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white motion-reduce:animate-none"
                      />
                      Sending…
                    </>
                  ) : (
                    <>
                      Send message <Icon.arrow width={18} aria-hidden />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Required() {
  return (
    <span aria-hidden className="text-accent">
      *
    </span>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  autoComplete,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  required?: boolean;
}) {
  return (
    <div className="min-w-0">
      <label htmlFor={name} className="mb-2 block font-semibold">
        {label} {required && <Required />}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        className="field"
      />
    </div>
  );
}
