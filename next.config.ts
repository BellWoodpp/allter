import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "r2bucket.aletterboxedanswers.com",
      },
    ],
  },
};

export default nextConfig;
