"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CONNECT_DIALOG, returnFocus } from "./ConnectButton";
import { contactLimits, type ContactField } from "@/data/contact";
import { Icon } from "./Icons";

const budgets = ["< $10k", "$10k–25k", "$25k–50k", "$50k+"];
const CUSTOM = "Custom";

const problems: Partial<Record<string, string>> = {
  invalid: "Please check your name and email address.",
  tooMany: "We've had a lot of messages just now. Please try again later.",
  failed: "Please try again.",
};

/**
 * The contact form, on every page beside the footer. Stays there while closed,
 * so a half-written message isn't lost. Open it with `openContact`.
 */
export default function ContactDialog({ email }: { email: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [status, setStatus] = useState<
    "idle" | "sending" | "invalid" | "tooMany" | "failed" | "done"
  >("idle");
  const [budget, setBudget] = useState("");
  const doneRef = useRef<HTMLHeadingElement>(null);
  const restarted = useRef(false);
  const pressedBackdrop = useRef(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const fields = Object.fromEntries(new FormData(e.currentTarget));
    if (budget === CUSTOM) fields.budget = fields.customBudget || CUSTOM;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
        signal: AbortSignal.timeout(30_000),
      });
      if (res.ok) {
        setStatus("done");
        setBudget("");
      } else if (res.status === 400) {
        setStatus("invalid");
        document.getElementById("name")?.focus();
      } else {
        setStatus(res.status === 429 ? "tooMany" : "failed");
      }
    } catch {
      setStatus("failed"); // the form stays as it was, to try again
    }
  }

  const problem = problems[status];
  const close = () => dialogRef.current?.close();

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
    <dialog
      ref={dialogRef}
      id={CONNECT_DIALOG}
      className="case md:w-[min(720px,calc(100vw-64px))]"
      aria-labelledby="connect-title"
      onClose={() => {
        if (status === "done") setStatus("idle"); // a fresh form next time
        returnFocus();
      }}
      // Only a press that starts on the backdrop closes, so selecting text and
      // releasing outside doesn't.
      onPointerDown={(e) => {
        pressedBackdrop.current = e.target === e.currentTarget;
      }}
      onClick={(e) => {
        if (pressedBackdrop.current && e.target === e.currentTarget) close();
      }}
    >
      <div>
        <div className="sticky top-0 z-10 h-0">
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="button button-line button-square absolute right-3 top-3 sm:right-4 sm:top-4"
          >
            <Icon.close width={20} aria-hidden />
          </button>
        </div>
        <div className="p-5 pb-8 sm:p-8 lg:p-10">
          {status === "done" ? (
            <div role="status">
              <h2
                id="connect-title"
                ref={doneRef}
                tabIndex={-1}
                className="t-h2 pr-14"
              >
                Message sent!
              </h2>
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
            <>
              <h2 id="connect-title" className="t-h2 pr-14">
                Let&apos;s connect
              </h2>
              <form
                onSubmit={onSubmit}
                className="mt-8 grid gap-6 sm:grid-cols-2"
              >
                <Field
                  label="Full name"
                  name="name"
                  autoComplete="name"
                  placeholder="Enter your name"
                  required
                />
                <Field
                  label="Email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Enter your email"
                  required
                />
                <div className="sm:col-span-2">
                  <Field
                    label="Company"
                    name="company"
                    autoComplete="organization"
                    placeholder="Enter your company name"
                  />
                </div>

                <fieldset className="min-w-0 sm:col-span-2">
                  <legend className="mb-2 font-semibold">Project budget</legend>
                  <div className="grid grid-cols-2 gap-2 md:grid-cols-5">
                    {[...budgets, CUSTOM].map((b) => (
                      <label
                        key={b}
                        className="relative block last:col-span-2 md:last:col-span-1"
                      >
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
                  {budget === CUSTOM && (
                    <div className="mt-4">
                      <Field
                        label="Your budget"
                        name="customBudget"
                        placeholder="Enter your budget"
                      />
                    </div>
                  )}
                </fieldset>

                {/* Hidden from people; the server refuses it when filled in. */}
                <div hidden>
                  <input
                    name="leaveEmpty"
                    aria-label="Leave empty"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="message" className="mb-2 block font-semibold">
                    How can we help?
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    maxLength={contactLimits.message}
                    placeholder="Enter your message"
                    className="field resize-y"
                  />
                </div>

                <div className="sm:col-span-2">
                  <div role="alert">
                    {problem && (
                      <p className="mb-4 font-semibold text-red-700">
                        Your message wasn&apos;t sent. {problem}
                        {email && (
                          <>
                            {" "}
                            You can also email us at{" "}
                            <a
                              href={`mailto:${email}`}
                              className="underline [overflow-wrap:anywhere]"
                            >
                              {email}
                            </a>
                            .
                          </>
                        )}
                      </p>
                    )}
                  </div>
                  <button
                    type="submit"
                    aria-disabled={status === "sending"}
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
            </>
          )}
        </div>
      </div>
    </dialog>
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
  name: Exclude<ContactField, "message"> | "customBudget";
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
        maxLength={contactLimits[name === "customBudget" ? "budget" : name]}
        required={required}
        pattern={type === "text" && required ? ".*\\S.*" : undefined}
        title={type === "text" && required ? label : undefined}
        autoComplete={autoComplete}
        placeholder={placeholder}
        className="field"
      />
    </div>
  );
}
