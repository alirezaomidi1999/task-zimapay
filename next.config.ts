import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
    images: {
    remotePatterns: [new URL('https://test.zimapay.com/**')],
  },
};

export default nextConfig;
