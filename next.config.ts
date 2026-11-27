import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/webp"],
  },
  /**
   * Build output directory.
   *
   * `next dev` and `next build` write incompatible chunk layouts. If both run
   * against the same directory you get "Cannot find module './<id>.js'" from
   * webpack-runtime. Set NEXT_DIST_DIR to build without disturbing a dev
   * server that is already running, e.g.
   *
   *   NEXT_DIST_DIR=.next-build npx next build
   */
  distDir: process.env.NEXT_DIST_DIR || ".next",
};

export default nextConfig;
