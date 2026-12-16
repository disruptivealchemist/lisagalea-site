"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { submitContact, type ContactFormState } from "@/app/contact/actions";

const interests = [
  { value: "corporate", label: "Corporate" },
  { value: "one-to-one", label: "One to One" },
  { value: "workshops", label: "Workshops & Events" },
];

const initialState: ContactFormState = { status: "idle" };

export function ContactForm({deliveryEnabled}: {deliveryEnabled:boolean}) {
  const [draft,setDraft]=useState("");
  function compose(e:React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form=new FormData(e.currentTarget);
    const value=(key:string)=>String(form.get(key)??"").trim();
    const body=[value("message"),"",[value("name"),value("lastName")].join(" ").trim(),
      value("email"),value("company"),value("timezone"),value("interest")].join("\n").trim();
    setDraft(body);
    if (body.length<1200) window.location.href="mailto:curious@lisagalea.com?subject=Website%20enquiry&body="+encodeURIComponent(body);
  }
  const [state, action, pending] = useActionState(submitContact, initialState);

  if (state.status === "success") {
    return (
      <div role="status" className="bauhaus-panel bg-gold p-10 text-center">
        <p className="font-heading text-2xl text-ink mb-3">Message received.</p>
        <p className="font-body text-sm text-ink/70">
          Lisa will be in touch soon. In the meantime, feel free to connect on{" "}
          <a
            href="https://www.linkedin.com/in/lisagalea/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-ink transition-colors"
          >
            LinkedIn
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form method="post" action={deliveryEnabled?action:undefined} onSubmit={deliveryEnabled?undefined:compose} className="space-y-6">
      {!deliveryEnabled && <p className="text-sm text-ink">Prepare your enquiry here, then send it from your email app. You can also email <a className="underline" href="mailto:curious@lisagalea.com">curious@lisagalea.com</a> directly.</p>}
      {/* Name */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block font-ui text-xs tracking-ui uppercase text-ink/60 mb-2">
            First Name <span className="text-gold" aria-hidden="true">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            autoComplete="given-name"
            className="field"
            placeholder="Lisa"
          />
        </div>
        <div>
          <label htmlFor="last-name" className="block font-ui text-xs tracking-ui uppercase text-ink/60 mb-2">
            Last Name
          </label>
          <input
            type="text"
            id="last-name"
            name="lastName"
            autoComplete="family-name"
            className="field"
            placeholder="Galea"
          />
        </div>
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className="block font-ui text-xs tracking-ui uppercase text-ink/60 mb-2">
          Email <span className="text-gold" aria-hidden="true">*</span>
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          autoComplete="email"
          className="field"
          placeholder="curious@example.com"
        />
      </div>

      {/* Country / Timezone + Company */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="timezone" className="block font-ui text-xs tracking-ui uppercase text-ink/60 mb-2">
            Country / Timezone
          </label>
          <input
            type="text"
            id="timezone"
            name="timezone"
            className="field"
            placeholder="Australia / AEST"
          />
        </div>
        <div>
          <label htmlFor="company" className="block font-ui text-xs tracking-ui uppercase text-ink/60 mb-2">
            Company Name
          </label>
          <input
            type="text"
            id="company"
            name="company"
            autoComplete="organization"
            className="field"
            placeholder="Acme Inc."
          />
        </div>
      </div>

      {/* Interest */}
      <fieldset>
        <legend className="font-ui text-xs tracking-ui uppercase text-ink/60 mb-3">
          What are you interested in?
        </legend>
        <div className="flex flex-wrap gap-3">
          {interests.map((interest) => (
            <label
              key={interest.value}
              className="flex items-center gap-2 cursor-pointer group"
            >
              <input
                type="radio"
                name="interest"
                value={interest.value}
                className="peer sr-only"
              />
              <span className="peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 px-4 py-2 rounded-pill border-2 border-ink/20 font-ui text-xs tracking-ui uppercase text-ink/60 group-has-[:checked]:border-gold group-has-[:checked]:text-ink group-has-[:checked]:bg-gold transition-colors duration-200 cursor-pointer">
                {interest.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* Message */}
      <div>
        <label htmlFor="message" className="block font-ui text-xs tracking-ui uppercase text-ink/60 mb-2">
          Message <span className="text-gold" aria-hidden="true">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          maxLength={5000} rows={5}
          className="field"
          placeholder="Tell me what you're working on or what you need..."
        />
      </div>

      <label className="flex items-start gap-3 text-sm text-ink">
        <input className="size-6 shrink-0 cursor-pointer appearance-auto accent-black" type="checkbox" name="consent" required />
        <span>Lisa Galea Consulting Pty Ltd can use my details to reply to this enquiry. <Link className="underline" href="/privacy">How my details are handled</Link></span>
      </label>
      {/* Error */}
      {state.status === "error" && (
        <p role="alert" className="font-body text-sm text-red-600">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="btn btn-filled disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {!deliveryEnabled ? "Prepare email" : pending ? "Sending…" : "Send Message"}
      </button>
      {draft && <div role="status"><p>Send from your email app to finish. If it didn’t open, copy this message to curious@lisagalea.com.</p>
        <textarea readOnly aria-label="Your email draft" rows={6} value={draft} className="field mt-3" onFocus={e=>e.currentTarget.select()} /></div>}
    </form>
  );
}
