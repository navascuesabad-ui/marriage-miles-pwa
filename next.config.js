const withPWA = require("next-pwa")({
  dest: "public",
  register: true,
  skipWaiting: true,
  // En desarrollo desactivamos SW para evitar caches raras
  disable: process.env.NODE_ENV === "development",
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
};

module.exports = withPWA(nextConfig);
