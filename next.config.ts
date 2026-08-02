import type { NextConfig } from "next";

const isGitHubPagesBuild = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: isGitHubPagesBuild ? "export" : undefined,
  // Vinext prerenders from an internal root URL. Browser routes and public
  // media use the shared sitePath helper; framework assets use this prefix.
  basePath: "",
  assetPrefix: isGitHubPagesBuild
    ? "https://artkelmendi.github.io/gafuri"
    : undefined,
  trailingSlash: false,
  images: {
    // Media in this project is already compressed locally. Keeping these
    // static assets direct also avoids coupling the public site to an optional
    // Cloudflare Images binding that is not declared in hosting.json.
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
