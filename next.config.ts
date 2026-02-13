
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'qjkddaxgfnuhgccthfck.supabase.co',
      },
      {
        protocol: 'https',
        hostname: 'pbs.twimg.com', // Twitter images
      },
      {
        protocol: 'https',
        hostname: '*.twimg.com',
      }
    ],
  },
};

export default nextConfig;
