import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    // cacheComponents: true, // Temporarily disabled due to compatibility issues
    authInterrupts: true,
  },
};

export default nextConfig;
