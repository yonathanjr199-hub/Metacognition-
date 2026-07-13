import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    // Prisma client works better without standalone on Vercel
  },
}

export default nextConfig