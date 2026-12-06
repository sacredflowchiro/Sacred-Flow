import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { mapsEmbedUrl, mapsUrl, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Location",
  description:
    "Contact Sacred Flow Chiropractic & Wellness at 677 Woodland Square Loop SE, Ste C6, Lacey, WA 98503. Text (360) 349-8815 or book online.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap narrow">
          <p className="eyebrow">Let&apos;s connect</p>
          <h1>Get in touch</h1>
          <p className="lead">
            Send us a message and we&apos;ll get back to you soon. Ready to book?{" "}
            <a href={site.bookingUrl} target="_blank" rel="noopener">Schedule online</a>.
          </p>
        </div>
      </section>
      <section className="alt">
        <div className="wrap contact-grid">
          <ContactForm />
          <aside className="contact-card">
            <h2 style={{ fontSize: "1.5rem" }}>{site.name}</h2>
            <address>
              <a href={mapsUrl} target="_blank" rel="noopener">
                {site.address.street}
                <br />
                {site.address.city}, {site.address.region} {site.address.postalCode}
              </a>
            </address>
            <p style={{ marginTop: "1rem" }}>
              <a href={site.smsHref}>{site.phone}</a> (texting preferred)
              <br />
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <iframe
              className="map"
              src={mapsEmbedUrl}
              title={`Map to ${site.name}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </aside>
        </div>
      </section>
    </>
  );
}
