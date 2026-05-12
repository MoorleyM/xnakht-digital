import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Add remote image hosts here per-client as needed.
    remotePatterns: [],
  },
};

export default nextConfig;
