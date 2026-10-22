import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  turbopack: { root: projectRoot },
  output: "export", // static site for GitHub Pages
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
