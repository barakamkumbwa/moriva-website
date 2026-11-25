import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Kurasa zote ziko chini ya /sw au /en. Mtu akifungua "/" anapelekwa /en (English ndiyo lugha ya msingi).
  async redirects() {
    return [{ source: "/", destination: "/en", permanent: false }];
  },
};

export default nextConfig;
