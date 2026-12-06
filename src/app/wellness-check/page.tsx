import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Free NET Wellness Check",
  description:
    "Take the free online Neuro Emotional Technique (NET) Wellness Check from Sacred Flow Chiropractic & Wellness in Lacey, WA.",
  alternates: { canonical: "/wellness-check/" },
};

export default function WellnessCheckPage() {
  return (
    <section className="section wellness-page">
      <div className="wrap wellness-grid">
        <div>
          <p className="eyebrow">Free Online Wellness Check</p>
          <h1>Curious whether NET is right for you?</h1>
          <span className="rule rule-left" />
          <p>
            Neuro Emotional Technique (NET) is a gentle mind-body approach that looks at how unresolved stress can be held
            in the body. The free online Wellness Check is a short questionnaire to help you explore how stress may be
            showing up for you.
          </p>
          <p>
            Share your details and we&apos;ll take you straight to the Wellness Check. Dr. Kelsey&apos;s team may reach
            out afterwards to answer any questions about NET.
          </p>
        </div>
        <div className="form-card">
          <ContactForm variant="wellness" />
        </div>
      </div>
    </section>
  );
}
