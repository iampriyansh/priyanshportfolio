import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: ["*.monkeycode-ai.live", "monkeycode-ai.live", "localhost"],
}

export default nextConfig
