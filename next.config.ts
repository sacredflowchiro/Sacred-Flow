import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keeps /privacy-policy/ and /terms-of-use/ at the exact addresses
  // registered for business texting (A2P).
  trailingSlash: true,

  async redirects() {
    // Old page addresses from earlier versions of the site.
    // /about and /what-to-expect still exist, so they need no redirect.
    return [
      { source: "/investment", destination: "/what-to-expect/", statusCode: 301 },
      { source: "/massage-&-bodywork", destination: "/services/massage-bodywork/", statusCode: 301 },
      { source: "/massage-%26-bodywork", destination: "/services/massage-bodywork/", statusCode: 301 },
      { source: "/a-note-from-dr-kelsey", destination: "/about/", statusCode: 301 },
    ];
  },
};

export default nextConfig;
