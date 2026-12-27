import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      // Standalone HTML course, served from public/learn/cpp.html
      { source: "/learn/cpp", destination: "/learn/cpp.html" },
    ];
  },
};

export default nextConfig;
