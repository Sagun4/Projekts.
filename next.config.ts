import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Note: cacheComponents is disabled because it conflicts with dynamic segments
  // Enable when all routes are static
  
  // Allow images from Clerk
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "img.clerk.com",
      },
    ],
  },
  
  // Cache static assets
  async headers() {
    return [
      {
        source: "/:all*(svg|jpg|jpeg|png|gif|ico|webp)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
}; 

export default nextConfig;
