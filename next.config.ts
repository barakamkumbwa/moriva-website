import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Picha za nje zinazoruhusiwa (hero ya Home inatumia picha ya Unsplash)
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  // Kurasa zote ziko chini ya /sw au /en. Mtu akifungua "/" anapelekwa /en (English ndiyo lugha ya msingi).
  async redirects() {
    return [{ source: "/", destination: "/en", permanent: false }];
  },
};

export default nextConfig;
