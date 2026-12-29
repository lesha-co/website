import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      // Inline file contents at build time as a Uint8Array.
      // (`type: "raw"` is broken in Next 16.2.4; newer versions support `type: "text"`.)
      "*.{txt,asc}": { type: "bytes" },
    },
  },
  // Configure headers for geolocation access
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "x-geo-enabled",
            value: "true",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/msba",
        destination: "/blog/factorio-status-bar-alerts",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
