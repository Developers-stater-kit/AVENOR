import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  compress: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    deviceSizes: [390, 640, 834, 1080, 1280, 1440, 1680, 1920, 2560],
    imageSizes: [64, 96, 120, 180, 200, 256, 384],
  },
};

export default nextConfig;
