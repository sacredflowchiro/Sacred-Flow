import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keeps /privacy-policy/ and /terms-of-use/ at the exact addresses
  // registered for business texting (A2P).
  trailingSlash: true,

  async redirects() {
    // Old page addresses from earlier versions of the site, sent to the
    // closest section of the home page.
    const to = (destination: string) => ({ destination, statusCode: 301 as const });
    return [
      { source: "/about", ...to("/#about") },
      { source: "/a-note-from-dr-kelsey", ...to("/#about") },
      { source: "/what-to-expect", ...to("/#faq") },
      { source: "/investment", ...to("/#faq") },
      { source: "/massage-&-bodywork", ...to("/#services") },
      { source: "/massage-%26-bodywork", ...to("/#services") },
      { source: "/contact", ...to("/#contact") },
    ];
  },
};

export default nextConfig;
