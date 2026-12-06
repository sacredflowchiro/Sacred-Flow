import type { Metadata, Viewport } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/jost/300.css";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Sacred Flow Chiropractic & Wellness | Chiropractor in Lacey, WA",
    template: "%s | Sacred Flow Chiropractic & Wellness",
  },
  description:
    "Your home for gentle, nervous system-centered chiropractic care in Lacey, WA. Chiropractic care, pediatric care and the Autonomic Regulation Method with Dr. Kelsey Clevenger, DC.",
  icons: { icon: "/images/logo.png", apple: "/images/logo.png" },
  openGraph: { siteName: site.name, locale: "en_US", type: "website" },
};

export const viewport: Viewport = { themeColor: "#19423e" };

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
