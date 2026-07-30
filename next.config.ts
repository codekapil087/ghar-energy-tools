import type { NextConfig } from "next";

const isSitesBuild = process.env.VINEXT_BUILD === "1";

const nextConfig: NextConfig = {
  output: isSitesBuild ? undefined : "export",
  trailingSlash: true,
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    unoptimized: true
  },
  experimental: {
    optimizePackageImports: ["lucide-react"]
  }
};

export default nextConfig;
