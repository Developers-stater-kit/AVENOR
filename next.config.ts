import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Lets a production build run beside `next dev` without both writing to .next (e.g. NEXT_DIST_DIR=.next-prod).
  distDir: process.env.NEXT_DIST_DIR || '.next',
  reactStrictMode: true,
  compress: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    deviceSizes: [390, 640, 834, 1080, 1280, 1440, 1680, 1920, 2560],
    imageSizes: [64, 96, 120, 180, 200, 256, 384],
    qualities: [70, 75, 80, 82, 85],
  },
};

export default nextConfig;
