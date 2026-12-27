import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Demo only: the site's own art comes straight from the site, so nothing is
  // copied here. On the real site these files are already at /img.
  async rewrites() {
    return [
      {
        source: "/img/:path*",
        destination: "https://odyssey.iiitd.edu.in/img/:path*",
      },
    ];
  },
};

export default nextConfig;
