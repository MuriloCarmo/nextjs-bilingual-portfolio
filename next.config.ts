import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  turbopack: {
    root: process.cwd(),
  },
  i18n: {
    locales: ['pt', 'en'],
    defaultLocale: 'pt',
  },
};

export default nextConfig;
