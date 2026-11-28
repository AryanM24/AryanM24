// GitHub Pages serves this repo at /AryanM24. Set PAGES_BASE_PATH="" if you move to a custom domain or aryanm24.github.io.
const basePath = process.env.PAGES_BASE_PATH ?? ""

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  turbopack: { root: import.meta.dirname },
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
}

export default nextConfig
