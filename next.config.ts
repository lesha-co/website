import type { NextConfig } from "next";
import { withBlogKit } from "blog-kit/config";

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

// Generates app/blog/ from public/blog/<slug>/index.md on every `next dev` /
// `next build` (or `npx blog-kit sync`). Plain data only.
export default withBlogKit(
  {
    basePath: "blog",
    baseUrl: "https://lesha.co",
    siteName: "Blog",
    description: "Thoughts, tutorials, and insights on web development",
    locale: "en_US",
    footerLinks: [
      { href: "/blog", label: "All posts" },
      { href: "/", label: "lesha.co" },
    ],
  },
  nextConfig,
);
