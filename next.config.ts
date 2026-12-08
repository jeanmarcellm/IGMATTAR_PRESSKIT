import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Capas dos sets (artwork do SoundCloud e do Mixcloud)
    remotePatterns: [
      new URL("https://i1.sndcdn.com/**"),
      new URL("https://thumbnailer.mixcloud.com/**"),
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
