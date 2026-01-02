/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      "cdn.dexscreener.com",
      "assets.coingecko.com",
      "raw.githubusercontent.com",
      "avatars.githubusercontent.com",
      "cryptologos.cc"
    ]
  }
};

module.exports = nextConfig;
