import Image from "next/image";
import ContactForm from "@/components/ContactForm";
import { MailIcon, PhoneIcon, PinIcon } from "@/components/Icons";
import { eventBanner, mapsEmbedUrl, mapsUrl, site, wellnessCheckUrl } from "@/lib/site";

const services = [
  {
    title: "Chiropractic Care",
    image: "/images/chiropractic.jpg",
    alt: "Dr. Kelsey adjusting a patient's upper back",
    text: "An intentional approach to care that supports the nervous system and reconnects the body to its natural rhythm. Through gentle, specific techniques, we help create the conditions for healing, regulation, and long term vitality.",
  },
  {
    title: "Pediatric Care",
    image: "/images/pediatric.jpg",
    alt: "Gentle chiropractic care for a child",
    text: "Gentle, nervous system-centered chiropractic care to support healthy development, emotional regulation, sleep, digestion, and growing bodies from infancy through adolescence.",
  },
  {
    title: "The Autonomic Regulation Method™",
    image: "/images/arm.jpg",
    alt: "Dr. Kelsey working with a patient lying down",
    text: "A clinically guided method, developed by Dr. Kelsey, that stabilizes the nervous system, reduces inflammatory patterns, and restores the body's ability to adapt and heal. This approach moves the body out of survival mode and into a state where true repair and regulation can occur.",
  },
];

const faqs = [
  {
    q: "What makes Sacred Flow different?",
    a: "We focus on the nervous system as the foundation of health and healing. Care is gentle, specific, and designed to support regulation, adaptability, and long term function, rather than chasing symptoms or short term fixes.",
  },
  {
    q: "Who do you typically work with?",
    a: "We support women and families navigating chronic stress, pain, autoimmune conditions, hormonal imbalance, fatigue, and nervous system dysregulation. Many of our patients come in after trying multiple approaches and are ready for a more structured, root-cause model of care.",
  },
  {
    q: "Do I need to be in pain to come in?",
    a: "No. Many patients seek care to improve regulation, resilience, and overall function rather than address acute pain. Symptoms are one expression of how the nervous system is adapting to stress.",
  },
  {
    q: "What is the Autonomic Regulation Method™?",
    a: "A structured approach to care designed to stabilize the nervous system, reduce inflammatory patterns, and restore the body's ability to adapt and heal. It helps shift the body out of chronic stress patterns into a more regulated, resilient state.",
  },
  {
    q: "What does a visit look like?",
    a: "Each visit is individualized and may include gentle chiropractic care, Network Spinal, somatic integration techniques, and supportive therapeutic modalities based on your body's needs that day.",
  },
  {
    q: "How quickly will I see results?",
    a: "Most patients begin noticing early shifts in sleep, stress tolerance, energy, or symptom patterns within the first several weeks. This work is progressive and designed to create lasting change over time.",
  },
  {
    q: "Do you bill insurance?",
    a: "While most of our patients choose to invest in their care directly, we are able to bill select Regence, Premera, UnitedHealthcare, Aetna, and Optum plans, as well as personal injury (auto insurance) claims. Because coverage and network participation vary by individual plan, we recommend contacting your insurance provider directly to confirm that Sacred Flow Chiropractic & Wellness is in-network with your specific policy.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        {eventBanner.show && (
          eventBanner.url ? (
            <a className="event-ribbon" href={eventBanner.url} target="_blank" rel="noopener">
              <span className="event-line1">{eventBanner.line1}</span>
              <span className="event-line2">{eventBanner.line2}</span>
            </a>
          ) : (
            <div className="event-ribbon">
              <span className="event-line1">{eventBanner.line1}</span>
              <span className="event-line2">{eventBanner.line2}</span>
            </div>
          )
        )}
        <div className="hero-inner">
          <p className="hero-eyebrow">Gentle · Nervous System-Centered · Holistic</p>
          <h1 className="hero-title">
            Sacred Flow
            <span className="hero-sub">Chiropractic &amp; Wellness</span>
          </h1>
          <p className="hero-text">Your home for gentle, nervous system-centered chiropractic care in Lacey, WA.</p>
          <a className="btn btn-teal" href={site.bookingUrl} target="_blank" rel="noopener">
            Schedule an Appointment
          </a>
        </div>
      </section>

      {/* Personal welcome */}
      <section className="section welcome">
        <div className="wrap center">
          <p className="eyebrow">A Personal Welcome</p>
          <h2>Begin Your Sacred Flow Journey</h2>
          <span className="rule" />
          <p className="intro">
            Before your first visit, Dr. Kelsey would love to introduce herself, share what Sacred Flow is all
            about, and help you feel at home before you even walk through the door.
          </p>
          <div className="video-frame">
            {/* Swap this placeholder for the welcome video once we have the file:
                <video src="/videos/welcome.mp4" controls preload="metadata" poster="/images/welcome-poster.jpg" /> */}
            <div className="video-placeholder">Welcome video coming soon</div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="section about">
        <div className="wrap about-grid">
          <div className="about-photo">
            <Image
              src="/images/kelsey.jpg"
              alt="Dr. Kelsey Clevenger, DC"
              width={558}
              height={469}
              sizes="(max-width: 860px) 100vw, 45vw"
            />
          </div>
          <div>
            <p className="eyebrow">About Our Care</p>
            <h2>Meet Dr. Kelsey</h2>
            <span className="rule rule-left" />
            <p>
              At Sacred Flow Chiropractic &amp; Wellness, care is rooted in connection, presence, and a deep respect
              for the body&apos;s innate intelligence. Rather than chasing symptoms, we focus on regulating the nervous
              system, the foundation of healing, so the body can shift out of stress and into a state where true repair
              and transformation can occur. Each session is intentionally designed, blending gentle chiropractic care,
              Network Spinal, somatic integration, and supportive therapies to help release stored tension, restore
              flow, and reconnect you to your body&apos;s natural rhythm.
            </p>
            <p>
              Dr. Kelsey&apos;s approach is both clinical and deeply human, creating a space where patients feel seen,
              safe, and supported in their healing process. She works with women, families, and individuals navigating
              everything from chronic pain and stress to pregnancy and pediatric care, guiding them back to a more
              regulated, connected, and resilient state. This is not quick fix care. It&apos;s a partnership in
              healing, where your body is met exactly where it is and supported in moving toward greater ease,
              vitality, and alignment.
            </p>
            <a className="btn btn-gold btn-small" href={site.bookingUrl} target="_blank" rel="noopener">
              Schedule an Appointment
            </a>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="section services">
        <div className="wrap center">
          <h2>The Services We Offer</h2>
          <span className="rule rule-light" />
          <div className="service-cards">
            {services.map((s) => (
              <article className="service-card" key={s.title}>
                <Image src={s.image} alt={s.alt} width={432} height={361} sizes="(max-width: 860px) 100vw, 33vw" />
                <div className="service-body">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </article>
            ))}
          </div>

          <article className="lounge-card">
            {/* Swap this glow for a photo of the Recovery Lounge once we have one:
                <Image src="/images/recovery-lounge.jpg" alt="..." fill sizes="(max-width: 860px) 100vw, 40vw" /> */}
            <div className="lounge-visual" aria-hidden="true">
              <span className="lounge-glow" />
            </div>
            <div className="lounge-body">
              <p className="eyebrow">New at Sacred Flow</p>
              <h3>The Recovery Lounge at Sacred Flow</h3>
              <p>
                A quiet, self-led 30-minute session to rest, restore, and let your body integrate your care. Settle onto
                a crystal-infused PEMF mat while red and near-infrared light gently surrounds you, then simply breathe and
                let your nervous system soften.
              </p>
              <ul className="lounge-list">
                <li>
                  <strong>PEMF (pulsed electromagnetic field)</strong> uses gentle, low-frequency pulses that may support
                  circulation, relaxation, better sleep, and the body&apos;s natural recovery processes.
                </li>
                <li>
                  <strong>Far infrared</strong> offers deep, soothing warmth that helps tight muscles release and invites the
                  body into a calm, rest-and-restore state.
                </li>
                <li>
                  <strong>Red light</strong> may support cellular energy, healthy skin, and tissue repair at the surface.
                </li>
                <li>
                  <strong>Near-infrared light</strong> reaches deeper into muscles and joints, where it may ease soreness and
                  support recovery.
                </li>
                <li>
                  <strong>Natural crystals</strong> layered within the mat hold and radiate gentle, even warmth, creating a
                  grounding, deeply relaxing experience.
                </li>
              </ul>
              <a className="btn btn-gold btn-small" href={site.bookingUrl} target="_blank" rel="noopener">
                Book a Recovery Lounge Session
              </a>
            </div>
          </article>

          <article className="lounge-card net-card">
            <div className="lounge-body">
              <h3>Neuro Emotional Technique (NET)</h3>
              <p>
                Neuro Emotional Technique is a gentle mind-body approach that looks at how unresolved stress can be held in
                the body. Using simple muscle testing, Dr. Kelsey identifies stress patterns your nervous system may still be
                carrying, then guides you through a brief, supported process with light contacts along the spine to help your
                body let them go.
              </p>
              <p>
                You don&apos;t need to relive or talk through past experiences in detail. NET is designed to help the body move
                out of old stress responses and into a calmer, more regulated state, and it pairs naturally with your
                chiropractic care.
              </p>
            </div>
            <div className="net-media">
              <div className="net-check">
                <p className="eyebrow">Free Online Wellness Check</p>
                <p className="net-check-title">Curious whether NET is right for you?</p>
                <p>Take the short online Wellness Check to explore how stress may be showing up in your body.</p>
                <a className="btn btn-gold btn-small" href={wellnessCheckUrl} target="_blank" rel="noopener">
                  Take the Wellness Check
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section faq">
        <div className="wrap narrow">
          <h2 className="center">Frequently Asked Questions</h2>
          <span className="rule" />
          <div className="faq-list">
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section contact">
        <div className="wrap contact-grid">
          <div>
            <p className="eyebrow">Get in Touch</p>
            <h2>Let&apos;s Connect!</h2>
            <span className="rule rule-left" />
            <p className="contact-intro">
              Please submit your information below and a member of our team will reach out to you shortly.
            </p>
            <div className="form-card">
              <ContactForm />
            </div>
          </div>
          <aside>
            <div className="info-card">
              <div className="info-row">
                <span className="info-icon"><PinIcon /></span>
                <div>
                  <p className="info-label">Find Us</p>
                  <a href={mapsUrl} target="_blank" rel="noopener">
                    {site.address.street}
                    <br />
                    {site.address.city}, {site.address.region} {site.address.postalCode}
                  </a>
                </div>
              </div>
              <div className="info-row">
                <span className="info-icon"><MailIcon /></span>
                <div>
                  <p className="info-label">We Love Email!</p>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </div>
              </div>
              <div className="info-row">
                <span className="info-icon"><PhoneIcon /></span>
                <div>
                  <p className="info-label">Text Is Best!</p>
                  <a href={site.smsHref}>{site.phone}</a>
                </div>
              </div>
            </div>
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
