import type { NextConfig } from "next";

// GitHub Pages serves project sites under /<repo>; the deploy workflow passes that in.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
