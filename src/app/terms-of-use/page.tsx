import type { Metadata } from "next";

// IMPORTANT: this address (/terms-of-use/) is registered for business texting (A2P).
// Keep the path exactly as it is. Paste the current live text below, word for word.

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of Use for Sacred Flow Chiropractic & Wellness.",
  alternates: { canonical: "/terms-of-use/" },
};

export default function TermsofUsePage() {
  return (
    <section className="page-hero">
      <div className="wrap narrow prose">
        <h1>Terms of Use</h1>
        <div className="placeholder-note">
          <p>
            <strong>Not ready to launch:</strong> the current Terms of Use text from sacredflow.life/terms-of-use/
            still needs to be copied here word for word.
          </p>
        </div>
      </div>
    </section>
  );
}
