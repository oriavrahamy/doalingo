import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/doalingo",
  assetPrefix: "/doalingo",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
