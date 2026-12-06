import Image from "next/image";
import Link from "next/link";
import { InstagramIcon } from "@/components/Icons";
import { site } from "@/lib/site";

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="logo-link" aria-label={`${site.name} home`}>
          <Image src="/images/logo.png" alt={`${site.name} logo`} width={120} height={120} priority />
        </Link>
        <div className="header-right">
          {/* Add a Facebook icon here once we have the page address. */}
          <a className="social" href={site.instagramUrl} target="_blank" rel="noopener" aria-label="Instagram">
            <InstagramIcon />
          </a>
          <a className="btn btn-gold" href={site.bookingUrl} target="_blank" rel="noopener">
            New Patients Start Here
          </a>
        </div>
      </div>
    </header>
  );
}
