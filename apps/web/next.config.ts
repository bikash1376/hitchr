import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // @repo/ui ships raw .tsx source (no build step), so Next must compile it.
  transpilePackages: ["@repo/ui"],
};

export default nextConfig;
