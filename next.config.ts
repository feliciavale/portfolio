import type { NextConfig } from "next";

// Static export: `npm run build` writes a plain website to ./out
// For GitHub Pages under /<repo>, build with NEXT_PUBLIC_BASE_PATH=/<repo>
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
