import type { Metadata } from "next";
import BookingCta from "@/components/BookingCta";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "What to Expect at Your First Visit",
  description:
    "What your first visit at Sacred Flow Chiropractic & Wellness in Lacey, WA looks like, how care unfolds, and how we approach the cost of care.",
  alternates: { canonical: "/what-to-expect/" },
};

export default function WhatToExpectPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap narrow">
          <p className="eyebrow">New here?</p>
          <h1>What to expect</h1>
          <p className="lead">Your first visit is about getting to know you. There&apos;s no rush and no pressure.</p>
        </div>
      </section>
      <section className="alt">
        <div className="wrap narrow prose">
          {/* Kelsey: adjust these steps to match how your visits actually run. */}
          <h2>Your first visit</h2>
          <ol className="steps">
            <li><strong>Book online.</strong> Choose a time that suits you on our <a href={site.bookingUrl} target="_blank" rel="noopener">booking page</a> and fill in your intake forms before you arrive.</li>
            <li><strong>Talk it through.</strong> Dr. Kelsey will listen to your story, your health history and what you hope to get from care.</li>
            <li><strong>Assessment.</strong> A gentle assessment helps Dr. Kelsey understand how your body and nervous system are adapting.</li>
            <li><strong>Your plan.</strong> Together you&apos;ll decide on next steps, so you always know what to expect.</li>
          </ol>
          <h2>How care unfolds</h2>
          <p>
            Care changes as you do. Visits are reassessed along the way, and your plan is adjusted to fit how
            you&apos;re responding.
          </p>
          <h2>Investment in your care</h2>
          <p>
            {/* Kelsey: add your pricing philosophy and current rates here (replaces the old "Investment" page). */}
            Sacred Flow offers care outside insurance-driven models, so your care is guided by what you need
            rather than by what a plan will cover. Reach out and we&apos;ll happily explain current options.
          </p>
        </div>
      </section>
      <BookingCta heading="Book your first visit" />
    </>
  );
}
