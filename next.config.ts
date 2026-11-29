import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  async rewrites() {
    return [{ source: "/profile", destination: "/profile/index.html" }];
  },
};

export default nextConfig;
