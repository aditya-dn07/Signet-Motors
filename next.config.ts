import type { NextConfig } from "next";
const config: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/finance-application", destination: "/finance", permanent: true },
      { source: "/trades", destination: "/trade-ins", permanent: true },
      { source: "/nz-wide-delivery", destination: "/delivery", permanent: true },
      { source: "/pre-order-from-japan", destination: "/pre-order", permanent: true },
      { source: "/happy-customers", destination: "/blog", permanent: true },
      { source: "/used-car-buying-guide", destination: "/blog/used-car-buying-guide", permanent: true },
    ];
  },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "trademe.tmcdn.co.nz", pathname: "/photoserver/**" }],
    formats: ["image/avif", "image/webp"],
    qualities: [75, 80, 90],
  },
};
export default config;

