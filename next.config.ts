import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/haller",
  assetPrefix: "/haller",
  trailingSlash: true,
};

export default nextConfig;
