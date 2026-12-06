import type { Metadata, Viewport } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Sacred Flow Chiropractic & Wellness | Chiropractor in Lacey, WA",
    template: "%s | Sacred Flow Chiropractic & Wellness",
  },
  description:
    "Gentle, nervous-system-based chiropractic care in Lacey, WA with Dr. Kelsey Clevenger, DC. Pregnancy, postpartum, pediatric and family care.",
  openGraph: { siteName: site.name, locale: "en_US", type: "website" },
};

export const viewport: Viewport = { themeColor: "#f6f1e9" };

// Structured data so Google can match the site to the Business Profile.
const localBusiness = {
  "@context": "https://schema.org",
  "@type": "Chiropractor",
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  telephone: "+1-360-349-8815",
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: "US",
  },
  sameAs: [site.instagramUrl],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
        />
      </body>
    </html>
  );
}
