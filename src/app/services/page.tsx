import type { Metadata } from "next";
import Link from "next/link";
import BookingCta from "@/components/BookingCta";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Chiropractic, pregnancy and postpartum, pediatric and family care, somatic integration, and massage and bodywork in Lacey, WA.",
  alternates: { canonical: "/services/" },
};

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap narrow">
          <p className="eyebrow">Services</p>
          <h1>Care for every season of life</h1>
          <p className="lead">Every plan of care is shaped around you, your body and your goals.</p>
        </div>
      </section>
      <section className="alt">
        <div className="wrap">
          <div className="cards">
            {services.map((s) => (
              <div className="card" key={s.slug}>
                <h2 style={{ fontSize: "1.4rem" }}>{s.title}</h2>
                <p>{s.summary}</p>
                <Link className="more" href={`/services/${s.slug}/`}>Learn more →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>
      <BookingCta />
    </>
  );
}
