import type { NextConfig } from "next";

const isGitHubPages = process.env.DEPLOY_TARGET === "github-pages";
// Cloudflare Pages sets CF_PAGES=1 in its own builds.
const isCloudflarePages = process.env.DEPLOY_TARGET === "cloudflare-pages" || process.env.CF_PAGES === "1";
const isStaticExport = isGitHubPages || isCloudflarePages;

const nextConfig: NextConfig = {
  ...(isStaticExport
    ? {
        output: "export" as const,
        ...(isGitHubPages ? { basePath: "/seymen-hukuk-burosu", trailingSlash: true } : {}),
      }
    : {}),
  images: isStaticExport
    ? { unoptimized: true }
    : { formats: ["image/avif", "image/webp"] },
};

export default nextConfig;
