import Link from "next/link";
import BookingCta from "@/components/BookingCta";
import { site } from "@/lib/site";
import { services } from "@/lib/services";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">Chiropractor in Lacey, WA</p>
            <h1>Gentle, nervous-system-based chiropractic care</h1>
            <p className="lead">
              Sacred Flow is a calm, trauma-informed space for individuals and families, from pregnancy and
              the postpartum season to little ones and every age in between.
            </p>
            <div className="actions">
              <a className="btn" href={site.bookingUrl} target="_blank" rel="noopener">Book online</a>
              <Link className="btn btn-ghost" href="/contact/">Ask a question</Link>
            </div>
          </div>
          {/* Replace with a photo of Dr. Kelsey or the clinic: <Image src="/images/..." /> */}
          <div className="hero-art" aria-hidden="true">Photo of Dr. Kelsey</div>
        </div>
      </section>

      <section className="alt">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Meet Dr. Kelsey</p>
            <h2>Care that meets you where you are</h2>
          </div>
          <div>
            <p>
              Dr. Kelsey Clevenger, DC, offers gentle chiropractic care that focuses on the nervous system and
              how your body adapts to stress. She is Webster trained and a BIRTHFIT coach, with a special love
              for supporting families through pregnancy, postpartum and childhood.
            </p>
            <Link href="/about/" className="more">More about Dr. Kelsey →</Link>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <p className="eyebrow">Services</p>
          <h2>How we can support you</h2>
          <div className="cards">
            {services.map((s) => (
              <div className="card" key={s.slug}>
                <h3>{s.title}</h3>
                <p>{s.summary}</p>
                <Link className="more" href={`/services/${s.slug}/`}>Learn more →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sand">
        <div className="wrap narrow faq">
          <h2 className="center">Questions people often ask</h2>
          <details>
            <summary>Is the care gentle?</summary>
            <p>Yes. Care at Sacred Flow is gentle and tailored to you. Dr. Kelsey will talk you through everything before your first adjustment.</p>
          </details>
          <details>
            <summary>Do you see children and pregnant clients?</summary>
            <p>Yes. Dr. Kelsey is Webster trained and works with families through pregnancy, postpartum and childhood.</p>
          </details>
          <details>
            <summary>Do you take insurance?</summary>
            <p>Sacred Flow offers care outside insurance-driven models. Reach out and we&apos;ll happily explain how visits work.</p>
          </details>
          <details>
            <summary>What&apos;s the best way to reach you?</summary>
            <p>Texting is preferred: <a href={site.smsHref}>{site.phone}</a>. You can also email <a href={`mailto:${site.email}`}>{site.email}</a> or <Link href="/contact/">send a message</Link>.</p>
          </details>
        </div>
      </section>

      <BookingCta />
    </>
  );
}
