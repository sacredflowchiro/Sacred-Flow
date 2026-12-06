import Link from "next/link";
import { mapsUrl, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-name">{site.name}</p>
          <p>{site.doctor}</p>
          <address>
            <a href={mapsUrl} target="_blank" rel="noopener">
              {site.address.street}
              <br />
              {site.address.city}, {site.address.region} {site.address.postalCode}
            </a>
          </address>
        </div>
        <div>
          <p>
            <a href={site.smsHref}>{site.phone}</a>
            <br />
            <small>Texting preferred</small>
          </p>
          <p><a href={`mailto:${site.email}`}>{site.email}</a></p>
          <p><a href={site.instagramUrl} target="_blank" rel="noopener">Instagram</a></p>
        </div>
        <div>
          <p><a className="btn btn-light" href={site.bookingUrl} target="_blank" rel="noopener">Book online</a></p>
          <p className="footer-links">
            <Link href="/privacy-policy/">Privacy Policy</Link>
            <br />
            <Link href="/terms-of-use/">Terms of Use</Link>
          </p>
        </div>
      </div>
      <div className="wrap footer-legal">
        <small>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</small>
      </div>
    </footer>
  );
}
