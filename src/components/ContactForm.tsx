"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { consentText, contactConsentText, site, wellnessCheckUrl } from "@/lib/site";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };

// Renders the consent sentence with "Privacy Policy" and "Terms of Service" linked,
// without changing a word of the registered wording.
function ConsentWithLinks({ text }: { text: string }) {
  const parts = text.split(/(Privacy Policy|Terms of Service)/);
  return (
    <>
      {parts.map((part, i) =>
        part === "Privacy Policy" ? (
          <Link key={i} href="/privacy-policy/" target="_blank">Privacy Policy</Link>
        ) : part === "Terms of Service" ? (
          <Link key={i} href="/terms-of-use/" target="_blank">Terms of Service</Link>
        ) : (
          part
        ),
      )}
    </>
  );
}

// "contact": the main contact form.
// "wellness": the NET Wellness Check sign-up, which sends people on to the check afterwards.
type Variant = "contact" | "wellness";

export default function ContactForm({ variant = "contact" }: { variant?: Variant }) {
  const isWellness = variant === "wellness";
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const startedAt = useRef<number>(0);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/lead/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: fd.get("firstName"),
          lastName: fd.get("lastName"),
          email: fd.get("email"),
          phone: fd.get("phone"),
          message: fd.get("message"),
          formType: variant,
          consentTransactional: fd.get("consentTransactional") === "on",
          consentMarketing: fd.get("consentMarketing") === "on",
          contactConsent: fd.get("contactConsent") === "on",
          website: fd.get("website"),
          startedAt: startedAt.current,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (res.ok && data.ok) {
        form.reset();
        setStatus({ kind: "sent" });
        if (isWellness) window.location.assign(wellnessCheckUrl);
      } else {
        setStatus({
          kind: "error",
          message: data.error || `Sorry, something went wrong. Please text or call us at ${site.phone}.`,
        });
      }
    } catch {
      setStatus({
        kind: "error",
        message: `Sorry, we couldn't send your message. Please text or call us at ${site.phone}.`,
      });
    }
  }

  if (status.kind === "sent" && isWellness) {
    return (
      <div className="form-thanks" role="status">
        <h3>Thank you! Taking you to the Wellness Check…</h3>
        <p>
          If it doesn&apos;t open in a few seconds,{" "}
          <a href={wellnessCheckUrl}>click here to start the Wellness Check</a>.
        </p>
      </div>
    );
  }

  if (status.kind === "sent") {
    return (
      <div className="form-thanks" role="status">
        <h3>Thank you, your message is on its way.</h3>
        <p>
          We&apos;ll be in touch soon. If you&apos;d like to get on the schedule now, you can{" "}
          <a href={site.bookingUrl} target="_blank" rel="noopener">book online</a> or text us at{" "}
          <a href={site.smsHref}>{site.phone}</a>.
        </p>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <div className="row">
        <label>
          <span>First name <span aria-hidden="true">*</span></span>
          <input name="firstName" autoComplete="given-name" required maxLength={80} />
        </label>
        <label>
          Last name
          <input name="lastName" autoComplete="family-name" maxLength={80} />
        </label>
      </div>
      <div className="row">
        <label>
          <span>Email <span aria-hidden="true">*</span></span>
          <input name="email" type="email" autoComplete="email" required maxLength={200} />
        </label>
        <label>
          {isWellness ? <span>Mobile phone <span aria-hidden="true">*</span></span> : "Mobile phone"}
          <input name="phone" type="tel" autoComplete="tel" maxLength={40} placeholder="(360) 555-0123" required={isWellness} />
        </label>
      </div>
      {!isWellness && (
        <label>
          How can we help?
          <textarea name="message" rows={5} maxLength={3000} />
          <small className="hint">Please keep it general and leave out any health details. We&apos;ll talk those through in person.</small>
        </label>
      )}

      {/* Honeypot: hidden from people, filled in by spam bots. */}
      <div className="hp" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <fieldset className="consent">
        <legend className="sr-only">Contact consent</legend>
        {isWellness && (
          <label className="check check-required">
            <input type="checkbox" name="contactConsent" required />
            <span>{contactConsentText} <span aria-hidden="true">*</span></span>
          </label>
        )}
        <label className="check">
          <input type="checkbox" name="consentTransactional" />
          <span><ConsentWithLinks text={consentText.transactional} /></span>
        </label>
        <label className="check">
          <input type="checkbox" name="consentMarketing" />
          <span>{consentText.marketing}</span>
        </label>
        <p className="consent-links">
          <Link href="/privacy-policy/" target="_blank">Privacy Policy</Link>
          {" · "}
          <Link href="/terms-of-use/" target="_blank">Terms of Use</Link>
        </p>
      </fieldset>

      {status.kind === "error" && (
        <p className="form-error" role="alert">{status.message}</p>
      )}

      <button className="btn" type="submit" disabled={status.kind === "sending"}>
        {status.kind === "sending" ? "Sending…" : isWellness ? "Continue to the Wellness Check" : "Submit"}
      </button>
    </form>
  );
}
