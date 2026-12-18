import type { NextConfig } from "next";

const isPreview = process.env.STATIC_PREVIEW === "true";
const basePath = isPreview ? "/sporna26" : "";

const nextConfig: NextConfig = {
  basePath,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  ...(isPreview && {
    output: "export",
    trailingSlash: true,
  }),
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: !isPreview,
  partialPrefetching: !isPreview,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    unoptimized: isPreview || process.env.NODE_ENV === "development",
  },
};

export default nextConfig;
