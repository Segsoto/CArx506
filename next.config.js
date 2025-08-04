/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: ['sharp']
  },
  images: {
    domains: ['api-inference.huggingface.co'],
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60,
  }
}

module.exports = nextConfig
