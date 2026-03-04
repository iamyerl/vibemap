import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['react-map-gl', 'maplibre-gl'],
  devIndicators: false,
};

export default nextConfig;
