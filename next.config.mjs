/** @type {import('next').NextConfig} */
const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig = {
  reactStrictMode: true,
  output: "export",
  images: {
    unoptimized: true
  },
  trailingSlash: true,
  basePath: isGithubPages ? "/gia-rebrand" : "",
  assetPrefix: isGithubPages ? "/gia-rebrand/" : "",
  env: {
    NEXT_PUBLIC_BASE_PATH: isGithubPages ? "/gia-rebrand" : ""
  }
};

export default nextConfig;
