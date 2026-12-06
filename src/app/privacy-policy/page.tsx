import type { Metadata } from "next";

// IMPORTANT: this address (/privacy-policy/) is registered for business texting (A2P).
// Keep the path exactly as it is. Paste the current live text below, word for word.

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Sacred Flow Chiropractic & Wellness.",
  alternates: { canonical: "/privacy-policy/" },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="page-hero">
      <div className="wrap narrow prose">
        <h1>Privacy Policy</h1>
        <div className="placeholder-note">
          <p>
            <strong>Not ready to launch:</strong> the current Privacy Policy text from sacredflow.life/privacy-policy/
            still needs to be copied here word for word.
          </p>
        </div>
      </div>
    </section>
  );
}
