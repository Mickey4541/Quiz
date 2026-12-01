/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // ✅ THIS is required for next build to export static HTML
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
