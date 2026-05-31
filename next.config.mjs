import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Sanity Studio and Next.js must share one styled-components instance (see s-c.sh/2BAXzed)
const styledComponentsPath = path.join(__dirname, "node_modules/styled-components");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  compiler: {
    styledComponents: true,
  },
  transpilePackages: ["next-sanity", "sanity", "@adobe/react-spectrum"],
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      "styled-components": styledComponentsPath,
    };
    return config;
  },
  turbopack: {
    resolveAlias: {
      "styled-components": "./node_modules/styled-components",
    },
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io" },
      { protocol: "https", hostname: "assets.awpmanga.ca" },
      { protocol: "https", hostname: "upload.wikimedia.org" },
      { protocol: "https", hostname: "cdn.brandfetch.io" },
    ],
  },
  // Prefer this repo when multiple lockfiles exist (e.g. parent workspace)
  outputFileTracingRoot: path.join(__dirname),
};

export default nextConfig;
