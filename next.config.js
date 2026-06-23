/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    // Ensure API routes using module-level state work in dev
    serverComponentsExternalPackages: [],
  },
};

module.exports = nextConfig;
