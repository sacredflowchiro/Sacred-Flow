import Image from "next/image";
import Link from "next/link";
import { CalendarIcon, InstagramIcon, PinIcon } from "@/components/Icons";
import { mapsUrl, nav, site, tagline } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Image src="/images/logo.png" alt="" width={56} height={56} />
          <p className="footer-name">{site.name}</p>
          <p className="footer-tagline">{tagline}</p>
        </div>
        <div>
          <p className="footer-heading">Quick Links</p>
          <ul className="footer-list">
            {nav.map((n) => (
              <li key={n.href}><Link href={n.href}>{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="footer-heading">Get in Touch</p>
          <ul className="footer-list">
            <li className="icon-line">
              <PinIcon size={15} />
              <a href={mapsUrl} target="_blank" rel="noopener">
                {site.address.street}, {site.address.city}, {site.address.region} {site.address.postalCode}
              </a>
            </li>
            <li className="icon-line">
              <CalendarIcon size={15} />
              <a className="strong" href={site.bookingUrl} target="_blank" rel="noopener">Schedule an Appointment</a>
            </li>
          </ul>
          <div className="footer-social">
            <a className="social social-small" href={site.instagramUrl} target="_blank" rel="noopener" aria-label="Instagram">
              <InstagramIcon size={14} />
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bar">
        <div className="wrap footer-bar-inner">
          <small>© {new Date().getFullYear()} {site.name}. All rights reserved.</small>
          <small className="footer-legal-links">
            <Link href="/terms-of-use/">Terms of Use</Link>
            <Link href="/privacy-policy/">Privacy Policy</Link>
          </small>
        </div>
      </div>
    </footer>
  );
}
