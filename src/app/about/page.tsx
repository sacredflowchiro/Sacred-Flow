import type { Metadata } from "next";
import BookingCta from "@/components/BookingCta";

export const metadata: Metadata = {
  title: "About Dr. Kelsey Clevenger, DC",
  description:
    "Meet Dr. Kelsey Clevenger, DC, of Sacred Flow Chiropractic & Wellness in Lacey, WA: gentle, trauma-informed, nervous-system-based care.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap narrow">
          <p className="eyebrow">About</p>
          <h1>Meet Dr. Kelsey</h1>
          <p className="lead">
            Dr. Kelsey Clevenger, DC, founded Sacred Flow as a calm, trauma-informed space for gentle,
            nervous-system-based care.
          </p>
        </div>
      </section>
      <section className="alt">
        <div className="wrap narrow prose">
          {/* Kelsey: replace this section with your own story and vision. */}
          <h2>The vision</h2>
          <p>
            Sacred Flow is a place to slow down, feel safe and reconnect with your body. Care is always gentle,
            collaborative and shaped around the person on the table.
          </p>
          <h2>Training & techniques</h2>
          <ul>
            <li>Network Spinal</li>
            <li>The Autonomic Regulation Method</li>
            <li>Webster Technique for pregnancy</li>
            <li>BIRTHFIT coach</li>
            <li>Neuro Emotional Technique (NET)</li>
            <li>Somatic Respiratory Integration (SRI)</li>
            <li>Soft tissue work</li>
          </ul>
          <h2>A note from Dr. Kelsey</h2>
          <p>
            {/* Kelsey: add your personal letter here (this replaces the old "A Note From Dr. Kelsey" page). */}
            Your personal note goes here.
          </p>
        </div>
      </section>
      <BookingCta />
    </>
  );
}
