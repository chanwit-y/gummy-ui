import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@gummy-ui/ui'],
  images: { unoptimized: true },
  serverExternalPackages: ['better-sqlite3'],
};

export default nextConfig;
