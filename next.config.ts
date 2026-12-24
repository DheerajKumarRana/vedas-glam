import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  devIndicators: false, // no "N" badge over the local preview
  partialPrefetching: true,
  images: { qualities: [75, 90] },
};

export default nextConfig;
