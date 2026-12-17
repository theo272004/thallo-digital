import path from "node:path";
import type { NextConfig } from "next";

/* One switch decides where the site thinks it lives.
   · GitHub Pages serves it from a project subpath, /thallo-digital.
   · Bluehost serves it from the domain root, so the prefix has to go.

   `basePath` covers what Next controls. It does NOT touch the hand-written
   hrefs and <img src> values throughout this codebase — those read the same
   value from `src/lib/site.ts`, which is why it is exported to the client here
   as well. The two must always agree, so they are derived from one expression. */
const basePath = process.env.DEPLOY_TARGET === "bluehost" ? "" : "/thallo-digital";

/* The new headings, under review: every build but the real site's. */
const review = process.env.DEPLOY_TARGET !== "bluehost";
const reviewType = review ? "./src/review/on.ts" : "./src/review/off.ts";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: {
    unoptimized: true
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_REVIEW: review ? "1" : ""
  },
  // Both bundlers: the build runs on Turbopack, the local preview on webpack.
  turbopack: {
    resolveAlias: { "review-type": reviewType }
  },
  webpack: (config) => {
    config.resolve.alias["review-type"] = path.resolve(reviewType);
    return config;
  }
};

export default nextConfig;
