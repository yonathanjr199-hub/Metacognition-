import type { NextConfig } from 'next'

const isAndroid = process.env.BUILD_TARGET === 'android'

const nextConfig: NextConfig = {
  output: isAndroid ? 'export' : undefined,
  images: { unoptimized: isAndroid },
}

export default nextConfig