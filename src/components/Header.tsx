import Link from "next/link";
import { nav, site } from "@/lib/site";

export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="brand" aria-label={`${site.name} home`}>
          <span className="brand-name">Sacred Flow</span>
          <span className="brand-sub">Chiropractic &amp; Wellness</span>
        </Link>
        <input type="checkbox" id="nav-toggle" className="nav-toggle" aria-hidden="true" />
        <label htmlFor="nav-toggle" className="nav-toggle-label" aria-label="Menu">
          <span />
        </label>
        <nav className="main-nav" aria-label="Main">
          {nav.map((item) => (
            <Link key={item.href} href={item.href}>{item.label}</Link>
          ))}
          <a className="btn btn-small" href={site.bookingUrl} target="_blank" rel="noopener">
            Book online
          </a>
        </nav>
      </div>
    </header>
  );
}
