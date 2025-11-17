import type { NextConfig } from "next";
import rewrites from "./next.config.rewrites.js";
const nextConfig: NextConfig = {
  // output: 'export',
  output: "standalone",
  /* config options here */
  rewrites: rewrites(),
  compress: true,
  poweredByHeader: false,
  reactStrictMode: false,
};

export default nextConfig;
