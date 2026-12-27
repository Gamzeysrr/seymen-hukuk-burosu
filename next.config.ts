import type { NextConfig } from "next";

const isGitHubPages = process.env.DEPLOY_TARGET === "github-pages";
const isCloudflarePages = process.env.DEPLOY_TARGET === "cloudflare-pages";
const isStaticExport = isGitHubPages || isCloudflarePages;

const nextConfig: NextConfig = {
  ...(isStaticExport
    ? {
        output: "export" as const,
        trailingSlash: true,
        ...(isGitHubPages ? { basePath: "/seymen-hukuk-burosu" } : {}),
      }
    : {}),
  images: isStaticExport
    ? { unoptimized: true }
    : { formats: ["image/avif", "image/webp"] },
};

export default nextConfig;
