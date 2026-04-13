import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // Transpile Three.js and R3F packages for proper ESM handling
  transpilePackages: ["three", "@react-three/fiber", "@react-three/drei"],

  // Optimize images
  images: {
    formats: ["image/avif", "image/webp"],
  },

  // Strict mode for better development experience
  reactStrictMode: true,

  // Hide the Next.js dev indicator badge
  devIndicators: false,

  // Fix workspace root detection in monorepo-like directories
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
