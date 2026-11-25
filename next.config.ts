import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Kurasa zote ziko chini ya /sw au /en. Mtu akifungua "/" anapelekwa /sw (lugha ya msingi).
  async redirects() {
    return [{ source: "/", destination: "/sw", permanent: false }];
  },
};

export default nextConfig;
