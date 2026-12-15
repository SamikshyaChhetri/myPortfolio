import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // serve modern formats: AVIF first, then WebP
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
