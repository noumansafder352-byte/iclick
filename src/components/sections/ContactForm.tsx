"use client";

import { ChevronDown, ShieldCheck } from "lucide-react";
import { useId, useRef, useState, type ChangeEvent, type SubmitEvent } from "react";
import { BUSINESS } from "@/lib/constants";

/*
  Frontend-only enquiry form.
  ----------------------------------------------------------------------
  There is no backend on this static site, so this form NEVER sends or
  stores anything. Values live only in React state for this page view
  (no localStorage, sessionStorage, cookies, URL parameters or analytics).

  To make it live, connect a UK GDPR-appropriate form processor over HTTPS
  in handleSubmit, add a privacy notice covering that processor, and replace
  the "not sent" message at the bottom with a real confirmation. Until then
  that message must stay, so visitors are never told an enquiry was sent.
  Keep collecting basic contact details only:
  no medical history, NHS numbers or prescription details.
*/

const INTERESTS = [
  "NHS prescription delivery",
  "Care home services",
  "Medication blister packs",
  "Private clinic services",
  "Something else",
] as const;

type FieldName = "name" | "phone" | "email" | "interest" | "consent";

interface FormValues {
  name: string;
  phone: string;
  email: string;
  interest: string;
  consent: boolean;
}

const EMPTY: FormValues = { name: "", phone: "", email: "", interest: "", consent: false };

/** Trim and strip control characters and angle brackets from free text. */
function clean(value: string) {
  return value.replace(/[\u0000-\u001F\u007F<>]/g, "").replace(/\s+/g, " ").trim();
}

function validate(values: FormValues): Partial<Record<FieldName, string>> {
  const errors: Partial<Record<FieldName, string>> = {};
  const name = clean(values.name);
  const phoneDigits = values.phone.replace(/[\s()-]/g, "");
  const email = clean(values.email);

  if (name.length < 2) errors.name = "Enter your full name.";
  else if (!/^[\p{L}][\p{L}' .-]*$/u.test(name)) errors.name = "Use letters, spaces, hyphens or apostrophes only.";

  if (!phoneDigits) errors.phone = "Enter a phone number so our team can call you back.";
  else if (!/^(\+44|0)\d{9,10}$/.test(phoneDigits)) errors.phone = "Enter a UK phone number, like 01782 213015 or 07700 900123.";

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = "Enter an email address like name@example.com, or leave it blank.";

  if (!INTERESTS.includes(values.interest as (typeof INTERESTS)[number])) errors.interest = "Choose what you'd like help with.";

  if (!values.consent) errors.consent = "Tick the box to confirm we can contact you about your enquiry.";

  return errors;
}

export function ContactForm() {
  const uid = useId();
  const [values, setValues] = useState<FormValues>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [status, setStatus] = useState<"idle" | "not-sent">("idle");
  const summaryRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const fieldId = (name: FieldName) => `${uid}-${name}`;
  const errorId = (name: FieldName) => `${uid}-${name}-error`;

  const update = (name: FieldName) => (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const target = event.target;
    const value = target instanceof HTMLInputElement && target.type === "checkbox" ? target.checked : target.value;
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
    setStatus("idle");
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);

    if (Object.keys(found).length > 0) {
      setStatus("idle");
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    // No form service is connected: nothing is transmitted. Tell the visitor plainly.
    setStatus("not-sent");
    requestAnimationFrame(() => statusRef.current?.focus());
  };

  const errorList = Object.entries(errors).filter(([, message]) => Boolean(message)) as [FieldName, string][];

  const inputClass = (name: FieldName) =>
    `mt-2 block w-full rounded-[10px] border bg-[#f8f9f6] px-4 py-3 focus:bg-white text-[1rem] text-ink placeholder:text-muted/60 transition-colors focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-gold ${
      errors[name] ? "border-[#b3261e]" : "border-line hover:border-green-800/40"
    }`;

  return (
    <form noValidate onSubmit={handleSubmit} aria-labelledby={`${uid}-title`} className="text-ink">
      <h3 id={`${uid}-title`} className="font-serif text-[1.6rem] font-bold leading-[1.2] text-green-900 sm:text-[1.85rem]">
        Register your <span className="font-normal italic text-green-800">interest</span>
      </h3>
      <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">Tell us a little about what you need.</p>
      <span aria-hidden="true" className="mt-5 block h-px w-14 bg-gold" />

      {errorList.length > 0 ? (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="mt-5 rounded-[3px] border-l-4 border-[#b3261e] bg-[#fcf1f0] p-4 text-[0.875rem] focus:outline-none"
        >
          <p className="font-semibold text-[#8c1d18]">Check the following:</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {errorList.map(([name, message]) => (
              <li key={name}>
                <a href={`#${fieldId(name)}`} className="text-[#8c1d18] underline underline-offset-2">
                  {message}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor={fieldId("name")} className="text-[0.875rem] font-semibold text-green-900">
            Full name
          </label>
          <input
            id={fieldId("name")}
            name="name"
            type="text"
            autoComplete="name"
            maxLength={80}
            value={values.name}
            onChange={update("name")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? errorId("name") : undefined}
            className={inputClass("name")}
          />
          <FieldError id={errorId("name")} message={errors.name} />
        </div>

        <div>
          <label htmlFor={fieldId("phone")} className="text-[0.875rem] font-semibold text-green-900">
            Phone number
          </label>
          <input
            id={fieldId("phone")}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={20}
            value={values.phone}
            onChange={update("phone")}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? errorId("phone") : undefined}
            className={inputClass("phone")}
          />
          <FieldError id={errorId("phone")} message={errors.phone} />
        </div>

        <div>
          <label htmlFor={fieldId("email")} className="text-[0.875rem] font-semibold text-green-900">
            Email <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id={fieldId("email")}
            name="email"
            type="email"
            autoComplete="email"
            maxLength={120}
            value={values.email}
            onChange={update("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? errorId("email") : undefined}
            className={inputClass("email")}
          />
          <FieldError id={errorId("email")} message={errors.email} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={fieldId("interest")} className="text-[0.875rem] font-semibold text-green-900">
            What would you like help with?
          </label>
          <div className="relative">
            <select
              id={fieldId("interest")}
              name="interest"
              value={values.interest}
              onChange={update("interest")}
              aria-invalid={Boolean(errors.interest)}
              aria-describedby={errors.interest ? errorId("interest") : undefined}
              className={`${inputClass("interest")} appearance-none pr-11`}
            >
              <option value="" disabled>
                Choose an option
              </option>
              {INTERESTS.map((interest) => (
                <option key={interest} value={interest}>
                  {interest}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-4 top-1/2 mt-1 h-4 w-4 -translate-y-1/2 text-green-800"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </div>
          <FieldError id={errorId("interest")} message={errors.interest} />
        </div>
      </div>

      <p className="mt-5 flex gap-2.5 text-[0.8125rem] leading-relaxed text-muted">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-green-800" strokeWidth={1.75} aria-hidden="true" />
        Please don&apos;t include medical details, NHS numbers or prescription information. Our team will ask for
        anything they need when they call you.
      </p>

      <div className="mt-5">
        <div className="flex items-start gap-3">
          <input
            id={fieldId("consent")}
            name="consent"
            type="checkbox"
            checked={values.consent}
            onChange={update("consent")}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? errorId("consent") : undefined}
            className="mt-0.5 h-5 w-5 shrink-0 accent-green-800"
          />
          <label htmlFor={fieldId("consent")} className="text-[0.875rem] leading-relaxed text-ink">
            I agree to IClick Pharmacy contacting me about this enquiry.
          </label>
        </div>
        <FieldError id={errorId("consent")} message={errors.consent} />
      </div>

      <button
        type="submit"
        className="mt-7 inline-flex min-h-12 w-full items-center justify-center rounded-[10px] bg-green-900 px-6 font-semibold text-white shadow-[0_14px_30px_-16px_rgba(6,61,46,0.7)] transition-colors duration-300 hover:bg-green-800"
      >
        Register Now
      </button>

      <div ref={statusRef} tabIndex={-1} aria-live="polite" className="focus:outline-none">
        {status === "not-sent" ? (
          <div className="mt-5 rounded-[3px] border border-green-800/25 bg-mist p-4 text-[0.875rem] leading-relaxed">
            <p className="font-semibold text-green-900">Your details have not been sent.</p>
            <p className="mt-1 text-ink">
              Online registration isn&apos;t connected yet, so nothing has been shared with our team. Please call{" "}
              <a href={BUSINESS.phoneHref} className="font-semibold text-green-800 underline underline-offset-2">
                {BUSINESS.phoneDisplay}
              </a>{" "}
              to register.
            </p>
          </div>
        ) : null}
      </div>
    </form>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-[0.8125rem] font-medium text-[#8c1d18]">
      {message}
    </p>
  );
}
