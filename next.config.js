/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      'fs/promises': false,
      fs: false,
      path: false,
    };
    return config;
  },
};

module.exports = nextConfig;
