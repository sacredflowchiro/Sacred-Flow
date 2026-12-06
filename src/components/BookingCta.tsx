import Link from "next/link";
import { site } from "@/lib/site";

export default function BookingCta({ heading = "Ready when you are" }: { heading?: string }) {
  return (
    <section className="cta">
      <div className="wrap narrow center">
        <h2>{heading}</h2>
        <p>Book your visit online, or reach out first with any questions. Texting is the quickest way to reach us.</p>
        <div className="actions">
          <a className="btn" href={site.bookingUrl} target="_blank" rel="noopener">Book online</a>
          <Link className="btn btn-ghost" href="/contact/">Get in touch</Link>
        </div>
      </div>
    </section>
  );
}
